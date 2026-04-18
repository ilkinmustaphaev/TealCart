@ECHO OFF
SETLOCAL

SET "BASE_DIR=%~dp0"
IF "%BASE_DIR:~-1%"=="\" SET "BASE_DIR=%BASE_DIR:~0,-1%"
SET "WRAPPER_DIR=%BASE_DIR%\.mvn\wrapper"
SET "WRAPPER_JAR=%WRAPPER_DIR%\maven-wrapper.jar"
SET "WRAPPER_PROPS=%WRAPPER_DIR%\maven-wrapper.properties"

IF NOT EXIST "%WRAPPER_JAR%" (
  ECHO Downloading Maven Wrapper jar...
  powershell -NoProfile -ExecutionPolicy Bypass -Command ^
    "$ErrorActionPreference = 'Stop';" ^
    "$props = Get-Content '%WRAPPER_PROPS%';" ^
    "$wrapperUrl = ($props | Where-Object { $_ -match '^wrapperUrl=' }) -replace '^wrapperUrl=', '';" ^
    "Invoke-WebRequest -UseBasicParsing -Uri $wrapperUrl -OutFile '%WRAPPER_JAR%';"
  IF ERRORLEVEL 1 (
    ECHO Failed to download Maven Wrapper jar.
    EXIT /B 1
  )
)

java "-Dmaven.multiModuleProjectDirectory=%BASE_DIR%" -classpath "%WRAPPER_JAR%" org.apache.maven.wrapper.MavenWrapperMain %*
EXIT /B %ERRORLEVEL%
