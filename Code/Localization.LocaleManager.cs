using System;
using System.Collections.Generic;
using System.Linq;
using Colossal;
using Colossal.Localization;
using Game.SceneFlow;

namespace Traffic
{
    public partial class Localization
    {
        internal class LocaleManager: IDisposable
        {
            private readonly Dictionary<string, AttachedSource> _attachedSources = new Dictionary<string, AttachedSource>();
            private LocalizationManager _vanillaLocalizationManager;
            private ModSettings _settings;
            private string _prevGameLocale;
            private bool _disposed;

            public LocaleManager(ModSettings settings)
            {
                _settings = settings;
                _vanillaLocalizationManager = GameManager.instance.localizationManager;
                _prevGameLocale = _vanillaLocalizationManager.activeLocaleId;
                Logger.Info("Subscribing to LocalizationManager.onActiveDictionaryChanged");
                _vanillaLocalizationManager.onActiveDictionaryChanged += OnActiveDictionaryChanged;
            }

            public (string, bool) ApplySettings(bool useGameLanguage, string currentLanguage)
            {
                string gameLocale = _vanillaLocalizationManager.activeLocaleId;
                _prevGameLocale = gameLocale;
                Logger.Info($"(ApplySettings) game locale {gameLocale} UseGameLocale: {useGameLanguage} mod locale: {currentLanguage}");
                if (!useGameLanguage && !LocaleSources.ContainsKey(currentLanguage))
                {
                    Logger.Info($"Custom mod locale {currentLanguage} not found, falling back to the game locale {gameLocale}");
                    useGameLanguage = true;
                }

                string modLocale = useGameLanguage ? gameLocale : currentLanguage;
                AttachSources(gameLocale, modLocale);
                return (modLocale, useGameLanguage);
            }

            public void UseLanguage(bool useGameLanguage, string modLocale)
            {
                string gameLocale = _vanillaLocalizationManager.activeLocaleId;
                Logger.Info($"(UseLanguage) UseGameLanguage: {useGameLanguage}, mod locale: {modLocale}, game locale: {gameLocale}");
                AttachSources(gameLocale, useGameLanguage ? gameLocale : modLocale);
            }

            private void OnActiveDictionaryChanged()
            {
                string gameLocale = _vanillaLocalizationManager.activeLocaleId;
                if (gameLocale == _prevGameLocale)
                {
                    return;
                }

                Logger.DebugLocale($"(OnActiveDictionaryChanged) Game locale {_prevGameLocale} -> {gameLocale}, UseGameLanguage: {_settings.UseGameLanguage}, mod locale: {_settings.CurrentLocale}");
                _prevGameLocale = gameLocale;
                if (_settings.UseGameLanguage)
                {
                    _settings.CurrentLocale = gameLocale;
                }
                AttachSources(gameLocale, _settings.CurrentLocale);
            }

            private void AttachSources(string gameLocale, string modLocaleForGameLocale)
            {
                foreach (string localeId in LocaleSources.Keys.Union(_attachedSources.Keys).ToList())
                {
                    if (localeId != gameLocale)
                    {
                        Attach(localeId, localeId);
                    }
                }
                Attach(gameLocale, modLocaleForGameLocale);
            }

            private void Attach(string localeId, string modLocale)
            {
                IDictionarySource source = LocaleSources.TryGetValue(modLocale, out var entry) ? entry.Item3 : null;
                _attachedSources.TryGetValue(localeId, out AttachedSource attached);
                if (attached?.Source == source)
                {
                    return;
                }

                if (attached != null)
                {
                    Logger.DebugLocale($"(Attach) Removing {attached} from {localeId}");
                    _attachedSources.Remove(localeId);
                    _vanillaLocalizationManager.RemoveSource(localeId, attached);
                    attached.Detach();
                }

                if (source != null)
                {
                    AttachedSource newSource = new AttachedSource(source);
                    Logger.DebugLocale($"(Attach) Adding {newSource} to {localeId}");
                    _attachedSources[localeId] = newSource;
                    _vanillaLocalizationManager.AddSource(localeId, newSource);
                }
            }

            public void Dispose()
            {
                if (_disposed) return;

                Logger.Info("Unsubscribing from LocalizationManager.onActiveDictionaryChanged");
                _vanillaLocalizationManager.onActiveDictionaryChanged -= OnActiveDictionaryChanged;
                _vanillaLocalizationManager = null;
                _settings = null;

                _disposed = true;
            }

            // LocalizationManager remembers every (locale, source) pair given to AddSource: it ignores the pair after RemoveSource and re-adds it on a bulk asset reload
            private sealed class AttachedSource : IDictionarySource
            {
                public IDictionarySource Source { get; private set; }

                public AttachedSource(IDictionarySource source)
                {
                    Source = source;
                }

                public void Detach()
                {
                    Source = null;
                }

                public IEnumerable<KeyValuePair<string, string>> ReadEntries(IList<IDictionaryEntryError> errors, Dictionary<string, int> indexCounts)
                {
                    return Source?.ReadEntries(errors, indexCounts) ?? Enumerable.Empty<KeyValuePair<string, string>>();
                }

                public void Unload()
                {
                    Source?.Unload();
                }

                public override string ToString()
                {
                    return Source?.ToString() ?? "Traffic.Locale.Detached";
                }
            }
        }
    }
}
