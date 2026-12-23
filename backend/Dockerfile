FROM maven:3.9-eclipse-temurin-21 AS build
ARG SERVICE
WORKDIR /workspace
COPY backend/${SERVICE}/pom.xml backend/${SERVICE}/pom.xml
RUN --mount=type=cache,target=/root/.m2 \
    for attempt in 1 2 3 4 5; do \
      mvn -B -ntp -f backend/${SERVICE}/pom.xml dependency:go-offline && exit 0; \
      sleep $((attempt * 15)); \
    done; \
    exit 1
COPY backend/${SERVICE}/src backend/${SERVICE}/src
COPY frontend/assets/images/splash-image.jpg frontend/assets/images/splash-image.jpg
RUN --mount=type=cache,target=/root/.m2 \
    for attempt in 1 2 3 4 5; do \
      mvn -B -ntp -f backend/${SERVICE}/pom.xml -DskipTests package \
        && cp backend/${SERVICE}/target/*.jar /workspace/app.jar \
        && exit 0; \
      sleep $((attempt * 15)); \
    done; \
    exit 1

FROM eclipse-temurin:21-jre-jammy
ARG SERVICE
RUN apt-get update && apt-get install -y --no-install-recommends curl ca-certificates \
    && if [ "$SERVICE" = "transactionservice" ]; then \
        curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
        && apt-get install -y --no-install-recommends nodejs \
        && npm install -g @github/copilot @github/copilot-linux-x64 \
        && npm cache clean --force; \
    fi \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=build /workspace/app.jar app.jar
ENV COPILOT_CLI_PATH=/usr/local/bin/copilot
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
