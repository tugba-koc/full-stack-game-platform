FROM maven:3.9-eclipse-temurin-21 AS build
ARG SERVICE
WORKDIR /workspace
COPY backend/platform-common/pom.xml backend/platform-common/pom.xml
COPY backend/platform-common/src backend/platform-common/src
COPY backend/${SERVICE}/pom.xml backend/${SERVICE}/pom.xml
COPY backend/${SERVICE}/src backend/${SERVICE}/src
COPY frontend/assets/images/splash-image.jpg frontend/assets/images/splash-image.jpg
RUN --mount=type=cache,id=game-platform-maven-v2,target=/root/.m2,sharing=locked \
    retry() { \
      for attempt in 1 2 3 4 5; do \
        "$@" && return 0; \
        sleep $((attempt * 15)); \
      done; \
      return 1; \
    }; \
    retry mvn -B -ntp -f backend/platform-common/pom.xml -DskipTests install \
      && retry mvn -B -ntp -f backend/${SERVICE}/pom.xml dependency:go-offline \
      && retry mvn -B -ntp -f backend/${SERVICE}/pom.xml -DskipTests package \
      && cp backend/${SERVICE}/target/*.jar /workspace/app.jar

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
ENV COPILOT_CLI_PATH=/usr/bin/copilot
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
