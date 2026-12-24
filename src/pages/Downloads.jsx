import React, { useEffect, useState } from 'react';
import { Monitor, Smartphone, Globe } from 'lucide-react';
import { trackKpi } from '../telemetry.js';
import { useI18n, usePageTitle } from '../locales/index.jsx';
import Window from '../components/Window.jsx';

const RELEASE_REPOSITORIES = {
  desktop: 'merchantgo-desktop',
  mobile: 'merchantgo-mobile',
};

export default function Downloads() {
  const { t } = useI18n();
  const d = t.downloads;
  usePageTitle(d.title);
  const [releases, setReleases] = useState({});
  const [releasesChecked, setReleasesChecked] = useState(false);

  useEffect(() => {
    Promise.all(
      Object.entries(RELEASE_REPOSITORIES).map(async ([client, repository]) => {
        try {
          const response = await fetch(`https://api.github.com/repos/Lumexio/${repository}/releases/latest`);
          return [client, response.ok ? await response.json() : null];
        } catch {
          return [client, null];
        }
      }),
    ).then((entries) => {
      setReleases(Object.fromEntries(entries));
      setReleasesChecked(true);
    });
  }, []);

  const releaseBinary = (client, label, extensions, event) => {
    const release = releases[client];
    // Releases also carry the bare app .exe and Squirrel stubs; the download is the Setup installer.
    const asset = release?.assets
      ?.filter((candidate) => extensions.some((extension) => candidate.name.toLowerCase().endsWith(extension)))
      .sort((left, right) => Number(/setup/i.test(right.name)) - Number(/setup/i.test(left.name)))[0];
    // GitHub allows 60 anonymous API calls an hour per address, so a failed check sends people to the releases page.
    const releasesPage = releasesChecked && !release ? `https://github.com/Lumexio/${RELEASE_REPOSITORIES[client]}/releases/latest` : undefined;
    return {
      label,
      size: asset ? `${(asset.size / 1024 / 1024).toFixed(1)} MB` : releasesPage ? d.onGithub : releasesChecked ? d.comingSoon : d.checking,
      url: asset?.browser_download_url || releasesPage,
      event,
    };
  };
  const tag = release => (release?.tag_name ? d.release.replace('{tag}', release.tag_name) : releasesChecked ? d.onGithub : d.checking);

  const apps = [
    { id: 'desktop', title: d.desktopTitle, desc: d.desktopDesc, Icon: Monitor, sticker: releases.desktop?.tag_name, status: tag(releases.desktop),
      binaries: [releaseBinary('desktop', d.windows, ['.exe'], 'download_windows'), releaseBinary('desktop', d.linux, ['.deb'], 'download_linux')] },
    { id: 'mobile', title: d.mobileTitle, desc: d.mobileDesc, Icon: Smartphone, sticker: releases.mobile?.tag_name, status: tag(releases.mobile),
      binaries: [releaseBinary('mobile', d.android, ['.apk'], 'download_android')] },
    { id: 'web', title: d.webTitle, desc: d.webDesc, Icon: Globe, status: d.webNote,
      binaries: [{ label: d.webLabel, size: '', url: 'https://app.merchantgo.store', event: 'launch_web_app' }] },
  ];

  return (
    <div className="page">
      <header className="page-head">
        <h1 className="page-title">{d.title}</h1>
        <p className="page-intro">{d.intro}</p>
      </header>

      <div className="apps">
        {apps.map(({ id, title, desc, Icon, sticker, status, binaries }) => (
          <Window key={id} id={`app-${id}`} title={title} icon={<Icon size={16} strokeWidth={2.25} />} sticker={sticker} status={[status]}>
            <p>{desc}</p>
            <div className="app-buttons">
              {binaries.map(bin => (
                <button
                  key={bin.label}
                  type="button"
                  className={`btn ${id === 'web' ? 'btn-primary' : ''}`.trim()}
                  disabled={!bin.url}
                  onClick={() => {
                    trackKpi(bin.event);
                    window.open(bin.url, '_blank', 'noopener,noreferrer');
                  }}
                >
                  <span>{bin.label}</span>
                  {bin.size && <span className="app-size">{bin.size}</span>}
                </button>
              ))}
            </div>
          </Window>
        ))}
      </div>

      <Window id="smartscreen" title={d.warningTitle} className="msgbox">
        <span className="msgbox-icon" aria-hidden="true">!</span>
        <p>{d.disclaimer}</p>
      </Window>
    </div>
  );
}
