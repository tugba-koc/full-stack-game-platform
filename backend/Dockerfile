FROM maven:3.9-eclipse-temurin-21 AS build
ARG SERVICE
WORKDIR /workspace
COPY backend/${SERVICE}/pom.xml backend/${SERVICE}/pom.xml
RUN --mount=type=cache,target=/root/.m2 \
    mvn -B -f backend/${SERVICE}/pom.xml dependency:go-offline
COPY backend/${SERVICE}/src backend/${SERVICE}/src
COPY frontend/assets/images/splash-image.jpg frontend/assets/images/splash-image.jpg
RUN --mount=type=cache,target=/root/.m2 \
    mvn -B -f backend/${SERVICE}/pom.xml -DskipTests package \
    && cp backend/${SERVICE}/target/*.jar /workspace/app.jar

FROM eclipse-temurin:21-jre-jammy
RUN apt-get update && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY --from=build /workspace/app.jar app.jar
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
