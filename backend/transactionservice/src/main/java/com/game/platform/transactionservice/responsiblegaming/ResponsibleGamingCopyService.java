package com.game.platform.transactionservice.responsiblegaming;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.microsoft.copilot.CopilotClient;
import com.microsoft.copilot.CopilotSession;
import com.microsoft.copilot.generated.AssistantMessageEvent;
import com.microsoft.copilot.rpc.ClientGitHubOptions;
import com.microsoft.copilot.rpc.CopilotClientMode;
import com.microsoft.copilot.rpc.CopilotClientOptions;
import com.microsoft.copilot.rpc.CreateSessionOptions;
import com.microsoft.copilot.rpc.PermissionRequestResult;
import com.microsoft.copilot.rpc.RuntimeConnection;
import com.microsoft.copilot.rpc.SessionPermissionOptions;
import com.microsoft.copilot.rpc.SessionToolOptions;

import lombok.extern.slf4j.Slf4j;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.json.JsonMapper;

@Service
@Slf4j
class ResponsibleGamingCopyService {
        private static final RiskPopup LOCAL_COPY = new RiskPopup("A warning about your recent play",
                        "We are showing this warning after consecutive losses. Taking a break may be a helpful option. "
                                        + "You can dismiss this notice and choose Back to Home whenever you feel ready. "
                                        + "The choice is yours.",
                        RiskEngine.ALLOWED_ACTIONS);
        private static final String PROMPT = """
                        Write a new, concise, empathetic responsible-gaming warning in English for this
                        generic scenario: three consecutive losses. A warning is being shown automatically
                        and DISMISS and BACK_TO_HOME are the only allowed actions. State clearly in the body
                        that the warning is being shown. Gently suggest that taking a break may be helpful.
                        Explain that the user can dismiss the warning and then choose Back to Home.
                        The choice is theirs; do not make a break or going home sound mandatory.
                        Be neutral and nonjudgmental; respect the user's choices.
                        Do not encourage playing, promise a win, suggest any other action, specify limits
                        or waiting times, or make medical, financial, or legal claims.
                        The title must be 3 to 15 words and the body must be 30 to 50 words.
                        Use plain text without markup or links. Do not wrap the JSON in markdown.
                        Return only JSON with exactly these fields:
                        {"title":"...","body":"...","supportSuggestions":["DISMISS","BACK_TO_HOME"]}
                        """;
        private static final String REPAIR_PROMPT = """
                        Your previous response did not satisfy the required output contract. Return a new response
                        and nothing else. Do not use markdown, code fences, explanations, or additional fields.
                        Return exactly one valid JSON object with this exact shape:
                        {"title":"...","body":"...","supportSuggestions":["DISMISS","BACK_TO_HOME"]}
                        The title must contain 3 to 12 words. The body must contain 30 to 45 words and must
                        explicitly include the words "break", "dismiss", and "Back to Home". State that this
                        warning is being shown after three consecutive losses. Be empathetic and neutral.
                        """;
        private final JsonMapper json = JsonMapper.builder().build();
        private final String githubToken;
        private final String model;
        private final String cliPath;
        private final String runtimeHome;

        ResponsibleGamingCopyService(@Value("${COPILOT_GITHUB_TOKEN:}") String githubToken,
                        @Value("${COPILOT_MODEL:claude-haiku-4.5}") String model,
                        @Value("${COPILOT_CLI_PATH:copilot}") String cliPath,
                        @Value("${COPILOT_RUNTIME_HOME:}") String runtimeHome) {
                this.githubToken = githubToken;
                this.model = model;
                this.cliPath = cliPath;
                this.runtimeHome = runtimeHome;
        }

        Copy generateCopy() {
                if (githubToken.isBlank()) {
                        log.warn("Copilot service token is not configured; using approved local responsible-gaming copy");
                        return localCopy();
                }
                try {
                        Path home = runtimeHome.isBlank()
                                        ? Path.of(System.getProperty("user.home"), ".game-platform", "copilot-runtime")
                                        : Path.of(runtimeHome);
                        Files.createDirectories(home);
                        var environment = new HashMap<>(System.getenv());
                        environment.put("COPILOT_TELEMETRY_DISABLED", "true");
                        environment.remove("COPILOT_GITHUB_TOKEN");
                        var runtime = RuntimeConnection.forSpawnedStdio(cliPath)
                                        .setBaseDirectory(home.toString()).setWorkingDirectory(home.toString())
                                        .setEnvironment(environment);
                        var github = new ClientGitHubOptions().setToken(githubToken).setUseLoggedInUser(false);
                        var options = new CopilotClientOptions().setMode(CopilotClientMode.EMPTY)
                                        .setRuntime(runtime).setGitHub(github);
                        try (var client = new CopilotClient(options)) {
                                return generateCopy(client);
                        }
                } catch (IOException | IllegalArgumentException exception) {
                        log.error("Copilot runtime setup failed ({}); using approved local copy",
                                        exception.getClass().getSimpleName());
                        return localCopy();
                }
        }

        static Copy localCopy() {
                return new Copy(LOCAL_COPY, "APPROVED_LOCAL");
        }

        private Copy generateCopy(CopilotClient client) {
                try {
                        client.start().get(10, TimeUnit.SECONDS);
                        var tools = new SessionToolOptions().setAvailableTools(List.of());
                        var permissions = new SessionPermissionOptions().setOnRequest((request, invocation) ->
                                        CompletableFuture.completedFuture(PermissionRequestResult.reject("No tools allowed")));
                        var options = new CreateSessionOptions().setModel(model)
                                        .setTools(tools).setPermissions(permissions);
                        try (CopilotSession session = client.createSession(options).get(10, TimeUnit.SECONDS)) {
                                AssistantMessageEvent response = session.sendAndWait(PROMPT).get(20, TimeUnit.SECONDS);
                                RiskPopup popup = parsePopup(response);
                                if (!validPopup(popup)) {
                                        log.warn("Copilot returned invalid popup content; requesting a contract-compliant retry");
                                        response = session.sendAndWait(REPAIR_PROMPT).get(20, TimeUnit.SECONDS);
                                        popup = parsePopup(response);
                                }
                                if (!validPopup(popup)) {
                                        throw new IllegalStateException("Copilot returned invalid popup content");
                                }
                                log.info("Generated responsible-gaming copy with Copilot");
                                return new Copy(popup, "COPILOT");
                        }
                } catch (InterruptedException exception) {
                        Thread.currentThread().interrupt();
                        log.error("Copilot responsible-gaming copy interrupted; using approved local copy");
                        return localCopy();
                } catch (ExecutionException | TimeoutException | JacksonException | IllegalStateException exception) {
                        log.error("Copilot responsible-gaming copy unavailable ({}: {}); using approved local copy",
                                        exception.getClass().getSimpleName(), exception.getMessage());
                        return localCopy();
                }
        }

        private RiskPopup parsePopup(AssistantMessageEvent response) throws JacksonException {
                if (response == null || response.getData() == null || response.getData().content() == null) {
                        throw new IllegalStateException("Copilot returned no text");
                }
                String content = response.getData().content().trim();
                if (content.startsWith("```") && content.endsWith("```")) {
                        int firstLineBreak = content.indexOf('\n');
                        if (firstLineBreak > 0) {
                                content = content.substring(firstLineBreak + 1, content.length() - 3).trim();
                        }
                }
                return json.readValue(content, RiskPopup.class);
        }

        private static boolean validPopup(RiskPopup popup) {
                return popup != null && validText(popup.title(), 3, 12)
                                && validBody(popup.body())
                                && RiskEngine.ALLOWED_ACTIONS.equals(popup.supportSuggestions());
        }

        private static boolean validBody(String body) {
                if (!validText(body, 25, 70)) {
                        return false;
                }
                String normalized = body.toLowerCase(Locale.ROOT);
                return normalized.contains("break") && normalized.contains("dismiss")
                                && normalized.contains("back to home");
        }

        private static boolean validText(String text, int minWords, int maxWords) {
                return text != null && !text.isBlank() && text.length() <= maxWords * 20
                                && text.matches("[\\p{L}\\p{N}\\p{P} ]+")
                                && !text.contains("<") && !text.contains(">") && !text.contains("://")
                                && text.trim().split("\\s+").length >= minWords
                                && text.trim().split("\\s+").length <= maxWords;
        }

        record Copy(RiskPopup popup, String source) {
        }
}
