@echo off
rem Run this after editing any file in art\foes with Aseprite, then reload the game.
setlocal
if not defined ASEPRITE set "ASEPRITE=D:\SteamLibrary\steamapps\common\Aseprite\Aseprite.exe"
if not exist "%~dp0img\foes" mkdir "%~dp0img\foes"
"%ASEPRITE%" -b --script-param "root=%~dp0." --script "%~dp0tools\foes\export.lua"
if /i not "%~1"=="nopause" pause
