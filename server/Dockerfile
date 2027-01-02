# Stage 1: Build the application with Maven and JDK 17
FROM maven:3.9.9-eclipse-temurin-17 AS build
WORKDIR /app

# Copy pom.xml and download dependencies to cache them
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copy source code and package the JAR
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Runtime image using eclipse-temurin JRE 17
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app

ARG JAR_VERSION=1.0.0
ARG JAR_NAME=server-${JAR_VERSION}.jar

# Project configuration (server.port / server.servlet.context-path from application*.yaml)
ENV SPRING_PROFILES_ACTIVE=prod \
    SERVER_PORT=8081 \
    SERVER_SERVLET_CONTEXT_PATH=/api \
    JAVA_OPTS=""

# Create a non-root user (Debian/Slim syntax)
RUN groupadd -r spring && useradd -r -g spring spring
USER spring:spring

# Copy the built JAR from the build stage, pinned to the release version
COPY --from=build /app/target/${JAR_NAME} app.jar

EXPOSE 8081

ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar app.jar"]
