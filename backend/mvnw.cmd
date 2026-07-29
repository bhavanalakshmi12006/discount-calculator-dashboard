@echo off
set MAVEN_PROJECTBASEDIR=%~dp0.
set WRAPPER_JAR=%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar
if not exist "%WRAPPER_JAR%" (
  echo The Maven Wrapper jar file is missing: %WRAPPER_JAR%
  exit /b 1
)
java -jar "%WRAPPER_JAR%" %*

