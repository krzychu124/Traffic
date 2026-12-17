using System;
using System.Reflection;
using Game.SceneFlow;

namespace Traffic.Utils
{
    internal static class CompatibilityChecks
    {
        private const int MinGameMajorVersion = 1;
        private const int MinGameMinorVersion = 7;
        private const int MinGamePatchVersion = 0;
        private static string MinGameVersion => $"{MinGameMajorVersion}.{MinGameMinorVersion}.{MinGamePatchVersion}";

        public static bool IsGameVersionSupported()
        {
            Colossal.Version gameVersion = Game.Version.current;
            if (gameVersion.majorVersion != MinGameMajorVersion)
            {
                return gameVersion.majorVersion > MinGameMajorVersion;
            }
            if (gameVersion.minorVersion != MinGameMinorVersion)
            {
                return gameVersion.minorVersion > MinGameMinorVersion;
            }
            return gameVersion.buildVersion >= MinGamePatchVersion;
        }

        public static void ReportUnsupportedGameVersion()
        {
            string current = Game.Version.current.shortVersion;
            string logMessage = $"Unsupported game version {current}, required {MinGameVersion} or newer. Mod not loaded.";
            Logger.Warning(logMessage);
            UnityEngine.Debug.LogWarning($"[{Mod.MOD_NAME}] {logMessage}");
            const string id = "Traffic_Unsupported_Game_Version";
            const string title = "Traffic Mod - Unsupported Game Version";
            string message = $"Game version {MinGameVersion} or newer is required (current: {current}).\nThe mod has not been loaded to prevent errors.";
            Game.PSI.NotificationSystem.Push(id,
                title,
                message,
                progressState: Colossal.PSI.Common.ProgressState.Failed,
                onClicked: () => {
                    Game.UI.MessageDialog dialog = new(title, message, Game.UI.Localization.LocalizedString.Id("Common.OK"));
                    GameManager.instance.userInterface.appBindings.ShowMessageDialog(dialog, _ => Game.PSI.NotificationSystem.Pop(id));
                });
        }

        public static void TrySearchingForIncompatibleTLEOnBepinEx()
        {
            try
            {
                string detectedRuntime = (string)typeof(GameManager).GetField("s_ModdingRuntime", BindingFlags.Static | BindingFlags.NonPublic)?.GetValue(null);
                if (!"BepInEx".Equals(detectedRuntime))
                {
                    Logger.Info($"TrySearchingForIncompatibleTLEOnBepinEx - {detectedRuntime} runtime, test skipped.");
                    return;
                }
                Type type = Type.GetType("C2VM.TrafficLightsEnhancement.Plugin, C2VM.TrafficLightsEnhancement", false);
                Type type2 = Type.GetType("C2VM.CommonLibraries.LaneSystem.Plugin, C2VM.CommonLibraries.LaneSystem", false);
                if (type != null || type2 != null)
                {
                    string path = System.IO.Directory.GetParent((type ?? type2).Assembly.Location)?.Parent?.FullName ?? string.Empty;
                    string id = "Traffic_Compatibility_Detector";
                    Game.PSI.NotificationSystem.Push(id,
                        "Traffic Mod Compatibility Report",
                        "Detected incompatible Traffic Lights Enhancement Mod!\nClick for more details.",
                        progressState: Colossal.PSI.Common.ProgressState.Failed,
                        onClicked: () => {
                            Game.UI.MessageDialog dialog = new(
                                "Traffic Mod Compatibility Report",
                                "**Traffic** mod compatibility detector found incompatible version of **Traffic Lights Enhancement** mod",
                                $"Please remove **Traffic Lights Enhancement** from \n{path.Replace("\\", "\\\\")}\n\n" +
                                "If you want to continue using that mod, subscribe the latest version from the **PDX Mods** platform.\n" +
                                "If you don't have any other mods running on **BepinEx**, consider removing this plugin as well.",
                                copyButton: true,
                                Game.UI.Localization.LocalizedString.Id("Common.OK"));
                            GameManager.instance.userInterface.appBindings.ShowMessageDialog(dialog, _ => Game.PSI.NotificationSystem.Pop(id));
                        }
                    );
                }
            }
            catch (Exception e)
            {
                UnityEngine.Debug.LogException(e);
            }
        }
    }
}
