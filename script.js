const SITE_CONTENT = {
  aboutBio: "The omb\u00fa is a tree that offers shelter to those passing through. Beneath its shade, we want to build a space free of cultural and social borders; a meeting point where diverse identities converge, unite and take root under the same pulse.",
  artists: [
    {
      name: "AGOSTO",
      setup: "Eurorack modular + Hybrid",
      bio: "Raw, industrial, dark and hypnotic techno. Original productions performed live on Eurorack modular and hybrid setups, with samplers and other live elements.",
      photo: "assets/artists/agosto.jpg",
      links: {
        instagram: "https://www.instagram.com/agostosound/",
        soundcloud: "https://soundcloud.com/agostosound"
      }
    },
    {
      name: "ALDANIA",
      setup: "DJ · Producer",
      bio: "From psytrance roots to fast, hypnotic and groovy techno at 138\u2013145 BPM, fusing hard groove and tribal influences with dark, organic textures.",
      photo: "assets/artists/aldania.jpg",
      links: {
        instagram: "https://www.instagram.com/aldania.vc/",
        soundcloud: "https://soundcloud.com/aldania-vc"
      }
    },
    {
      name: "ANGLE",
      setup: "Live hardware",
      bio: "Live hardware sets that blend the raw energy of hardgroove with Detroit techno, seeking a closer connection between human and machine.",
      photo: "assets/artists/angle.jpg",
      links: {
        instagram: "https://www.instagram.com/2the_angle/",
        soundcloud: "https://soundcloud.com/2the_angle"
      }
    },
    {
      name: "BORIS",
      setup: "Eurorack modular",
      bio: "Raw, energetic and delirious techno, built live on a Eurorack modular system and shaped by improvisation.",
      photo: "assets/artists/boris.jpg",
      links: {
        instagram: "https://www.instagram.com/cugatboris.tattoo/",
        soundcloud: "https://soundcloud.com/boris-cugat"
      }
    }
  ],
  sets: [
    {
      artist: "AGOSTO",
      title: "RT002 - Raw Techno DJ Set",
      url: "https://www.mixcloud.com/agostosound/rt002-raw-techno-dj-set/",
      artwork: "assets/sets/agosto-rt002.jpg"
    },
    {
      artist: "ALDANIA",
      title: "Techstratosferico",
      url: "https://soundcloud.com/aldania-vc/techstratosferico",
      artwork: ""
    },
    {
      artist: "ANGLE",
      title: "Live Set 1",
      url: "https://soundcloud.com/2the_angle/live-set-1",
      artwork: ""
    },
    {
      artist: "BORIS",
      title: "Set Uno",
      url: "https://soundcloud.com/boris-cugat/set-uno",
      artwork: ""
    }
  ],
  media: [
    { src: "assets/photos/photo-01.jpg", alt: "Crowd at Rave in the Park" },
    { src: "assets/photos/photo-02.jpg", alt: "AGOSTO and ANGLE playing on CDJs under a tent" },
    { src: "assets/photos/photo-03.jpg", alt: "ALDANIA playing on CDJs" },
    { src: "assets/photos/photo-04.jpg", alt: "BORIS playing live on his Eurorack modular system" },
    { src: "assets/photos/photo-05.jpg", alt: "ANGLE's live hardware setup" }
  ],
  social: {
    instagram: "https://www.instagram.com/ombu.collective/",
    soundcloud: "https://soundcloud.com/ombu-collective",
    youtube: "https://www.youtube.com/@OMBUCollective"
  },
  contactEmail: "ombu.collective@gmail.com"
};

const LABELS = {
  instagram: "Instagram",
  soundcloud: "SoundCloud",
  youtube: "YouTube"
};

const isKnownUrl = (value) => {
  if (!value || value.includes("[TBD]")) return false;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

const createExternalLink = (label, value, className = "") => {
  const hasUrl = isKnownUrl(value);
  if (!hasUrl) return null;
  const element = document.createElement(hasUrl ? "a" : "span");
  element.className = className || "profile-link";

  if (className === "listen-link") {
    const name = document.createElement("span");
    name.textContent = label;
    element.append(name);
  } else {
    element.textContent = label;
  }

  if (hasUrl) {
    element.href = value;
    element.target = "_blank";
    element.rel = "noopener noreferrer";
    element.setAttribute("aria-label", `${label} opens in a new tab`);
  } else {
    element.classList.add("is-disabled");
    element.setAttribute("aria-disabled", "true");
  }

  return element;
};

const createImage = (src, alt) => {
  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => image.classList.add("is-missing"), { once: true });
  return image;
};

const renderArtists = () => {
  const mount = document.querySelector("[data-artists]");
  if (!mount) return;

  const fragment = document.createDocumentFragment();

  SITE_CONTENT.artists.forEach((artist, index) => {
    const article = document.createElement("article");
    article.className = "artist reveal";

    const media = document.createElement("div");
    media.className = "artist-media";
        media.append(createImage(artist.photo, `${artist.name} portrait`));

    const title = document.createElement("h3");
    title.textContent = artist.name;

    article.append(media, title);

    if (artist.setup) {
      const setup = document.createElement("p");
      setup.className = "artist-setup";
      setup.textContent = artist.setup;
      article.append(setup);
    }

    if (artist.bio) {
      const bio = document.createElement("p");
      bio.textContent = artist.bio;
      article.append(bio);
    }

    const links = document.createElement("div");
    links.className = "profile-links";
    Object.entries(artist.links).forEach(([key, value]) => {
      const link = createExternalLink(LABELS[key] || key, value);
      if (link) links.append(link);
    });
    if (links.childElementCount) article.append(links);
    fragment.append(article);
  });

  mount.append(fragment);
};

const renderMedia = () => {
  const mount = document.querySelector("[data-media-gallery]");
  if (!mount) return;

  const fragment = document.createDocumentFragment();

  SITE_CONTENT.media.forEach(({ src, alt }) => {
    const figure = document.createElement("figure");
    figure.className = "media-item reveal";
        figure.append(createImage(src, alt));
    fragment.append(figure);
  });

  mount.append(fragment);
};

const renderSocialLinks = () => {
  const listenMount = document.querySelector("[data-social-links]");
  const footerMount = document.querySelector("[data-footer-links]");

  Object.entries(SITE_CONTENT.social).forEach(([key, value]) => {
    const label = LABELS[key] || key;
    const listenLink = createExternalLink(label, value, "listen-link");
    const footerLink = createExternalLink(label, value);
    if (listenLink) listenMount?.append(listenLink);
    if (footerLink) footerMount?.append(footerLink);
  });
};

const renderContact = () => {
  const contact = document.querySelector("[data-contact-link]");
  if (!contact) return;

  const email = SITE_CONTENT.contactEmail;

  if (email && email.includes("@")) {
    contact.textContent = email;
    contact.href = `mailto:${email}`;
  } else {
    contact.closest("p")?.remove();
  }
};

const renderAbout = () => {
  const about = document.querySelector("[data-about-bio]");
  if (about) about.textContent = SITE_CONTENT.aboutBio;
};

const playbackProvider = (url) => (/mixcloud\.com/i.test(url || "") ? "mixcloud" : "soundcloud");
const providerLabels = { mixcloud: "Mixcloud", soundcloud: "SoundCloud" };

const setPlaybackTarget = (element, title, url, id, label = "Play") => {
  element.dataset.playUrl = url;
  element.dataset.trackId = id;
  element.dataset.trackTitle = title;
  element.dataset.defaultLabel = label;
  element.setAttribute("aria-label", `${label} ${title}`);
};

const SET_ARTWORK_FALLBACK = "assets/textures/texture-perforated.webp";

// Uses the artwork uploaded with the set on SoundCloud or Mixcloud.
const loadRemoteArtwork = async (url, image) => {
  try {
    if (playbackProvider(url) === "mixcloud") {
      const key = new URL(url).pathname;
      const response = await fetch(`https://api.mixcloud.com${key}`);
      const data = await response.json();
      const src = data.pictures?.extra_large || data.pictures?.large;
      if (src) image.src = src;
      return;
    }
    const response = await fetch(`https://soundcloud.com/oembed?format=json&url=${encodeURIComponent(url)}`);
    const data = await response.json();
    if (data.thumbnail_url) image.src = data.thumbnail_url.replace(/-t\d+x\d+\./, "-t500x500.");
  } catch {
    // Keep the fallback image.
  }
};

const renderSets = () => {
  const mount = document.querySelector("[data-sets]");
  if (!mount) return;

  const fragment = document.createDocumentFragment();

  SITE_CONTENT.sets.forEach((set, index) => {
    if (!isKnownUrl(set.url)) return;
    const id = `set-${index + 1}`;
    const fullTitle = `${set.artist} \u2014 ${set.title}`;

    const card = document.createElement("article");
    card.className = "set-card reveal";

    const artwork = document.createElement("button");
    artwork.type = "button";
    artwork.className = "set-artwork";
    setPlaybackTarget(artwork, fullTitle, set.url, id);
    const cover = createImage(set.artwork || SET_ARTWORK_FALLBACK, `${set.artist} \u2014 ${set.title} artwork`);
    artwork.append(cover);
    if (!set.artwork) loadRemoteArtwork(set.url, cover);

    const meta = document.createElement("div");
    meta.className = "set-meta";
    const artist = document.createElement("h3");
    artist.textContent = set.artist;
    const title = document.createElement("p");
    title.textContent = set.title;
    const source = document.createElement("p");
    source.className = "set-source";
    source.textContent = providerLabels[playbackProvider(set.url)];
    meta.append(artist, title, source);

    const play = document.createElement("button");
    play.type = "button";
    play.className = "set-play";
    play.textContent = "\u25B6";
    play.dataset.iconOnly = "true";
    setPlaybackTarget(play, fullTitle, set.url, id);

    card.append(artwork, meta, play);
    fragment.append(card);
  });

  mount.append(fragment);
};

const setupPlayer = () => {
  const shell = document.querySelector("[data-player]");
  if (!shell) return;
  document.body.append(shell);

  const title = document.querySelector("[data-player-title]");
  const currentTime = document.querySelector("[data-player-current]");
  const durationTime = document.querySelector("[data-player-duration]");
  const progress = document.querySelector("[data-player-progress]");
  const source = document.querySelector("[data-player-source]");
  const artwork = document.querySelector("[data-player-artwork]");
  const toggle = document.querySelector("[data-player-toggle]");
  const closeButton = document.querySelector("[data-player-close]");
  const state = { currentTrack: null, duration: 0, isPlaying: false, position: 0, provider: null, timer: null };

  const formatTime = (milliseconds) => {
    const seconds = Math.max(0, Math.floor((milliseconds || 0) / 1000));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  };

  const updateTrackButtons = () => {
    document.querySelectorAll(".set-play[data-track-id]").forEach((button) => {
      const active = state.currentTrack?.id === button.dataset.trackId;
      const iconOnly = button.dataset.iconOnly === "true";
      button.classList.toggle("is-playing", active && state.isPlaying);
      button.setAttribute("aria-pressed", String(active && state.isPlaying));
      button.textContent = iconOnly ? (active && state.isPlaying ? "❚❚" : "▶") : (active && state.isPlaying ? "Playing" : button.dataset.defaultLabel);
    });
  };

  const updateUi = () => {
    const ratio = state.duration ? Math.min(state.position / state.duration, 1) : 0;
    title.textContent = state.currentTrack?.title || "";
    artwork.src = state.currentTrack?.artwork || "";
    currentTime.textContent = formatTime(state.position);
    durationTime.textContent = formatTime(state.duration);
    source.href = state.currentTrack?.url || "https://soundcloud.com/ombu-collective";
    source.textContent = `via ${providerLabels[state.provider] || providerLabels.soundcloud}`;
    progress.style.setProperty("--progress", String(ratio));
    progress.setAttribute("aria-valuemax", String(Math.round(state.duration)));
    progress.setAttribute("aria-valuenow", String(Math.round(state.position)));
    progress.setAttribute("aria-valuetext", `${formatTime(state.position)} of ${formatTime(state.duration)}`);
    toggle.textContent = state.isPlaying ? "❚❚" : "▶";
    toggle.setAttribute("aria-label", state.isPlaying ? "Pause current set" : "Play current set");
    toggle.setAttribute("aria-pressed", String(state.isPlaying));
    updateTrackButtons();
  };

  const activePlayer = () => players[state.provider];
  const isReady = () => Boolean(activePlayer()?.isReady());

  const refreshProgress = () => {
    if (!isReady()) return;
    activePlayer().getProgress((position, duration) => {
      state.position = position;
      state.duration = duration;
      updateUi();
    });
  };

  const stopProgressTimer = () => {
    if (state.timer) window.clearInterval(state.timer);
    state.timer = null;
  };

  const startProgressTimer = () => {
    stopProgressTimer();
    refreshProgress();
    state.timer = window.setInterval(refreshProgress, 250);
  };

  // Widget events only count while their provider is the one in the player bar.
  const playbackEvents = (provider) => {
    const forProvider = (handler) => () => {
      if (state.provider === provider) handler();
    };
    return {
      play: forProvider(() => {
        state.isPlaying = true;
        startProgressTimer();
        updateUi();
      }),
      pause: forProvider(() => {
        state.isPlaying = false;
        stopProgressTimer();
        refreshProgress();
        updateUi();
      }),
      finish: forProvider(() => {
        state.isPlaying = false;
        state.position = state.duration;
        stopProgressTimer();
        updateUi();
      })
    };
  };

  const createSoundCloudPlayer = (iframe, events) => {
    const soundCloud = window["SC"];
    if (!soundCloud?.Widget || !iframe) return null;
    const options = { auto_play: true, hide_related: true, show_comments: false, show_reposts: false, visual: false };
    const player = { pendingUrl: null, ready: false, widget: null };

    const bindWidgetEvents = () => {
      player.widget.bind(soundCloud.Widget.Events.READY, () => {
        player.ready = true;
        if (player.pendingUrl) player.widget.load(player.pendingUrl, options);
      });
      player.widget.bind(soundCloud.Widget.Events.PLAY, events.play);
      player.widget.bind(soundCloud.Widget.Events.PAUSE, events.pause);
      player.widget.bind(soundCloud.Widget.Events.FINISH, events.finish);
    };

    return {
      isReady: () => player.ready,
      load: (url) => {
        player.pendingUrl = url;
        if (player.ready) {
          player.widget.load(url, options);
          return;
        }
        if (iframe.src) return;
        iframe.addEventListener("load", () => {
          player.widget = soundCloud.Widget(iframe);
          bindWidgetEvents();
        }, { once: true });
        iframe.src = `https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&auto_play=true&hide_related=true&show_comments=false&show_reposts=false&visual=false`;
      },
      getProgress: (callback) => {
        player.widget.getPosition((position) => {
          player.widget.getDuration((duration) => callback(position, duration));
        });
      },
      toggle: () => {
        player.widget.isPaused((isPaused) => {
          if (isPaused) player.widget.play();
          else player.widget.pause();
        });
      },
      pause: () => {
        if (player.ready) player.widget.pause();
      },
      seekTo: (milliseconds) => player.widget.seekTo(milliseconds)
    };
  };

  // Mixcloud reports time in seconds; the player bar works in milliseconds.
  const createMixcloudPlayer = (iframe, events) => {
    const mixcloud = window["Mixcloud"];
    if (!mixcloud?.PlayerWidget || !iframe) return null;
    const player = { pendingKey: null, ready: false, widget: null };
    const feedKey = (url) => new URL(url).pathname;

    return {
      isReady: () => player.ready,
      load: (url) => {
        const key = feedKey(url);
        const isLoaded = player.pendingKey === key;
        player.pendingKey = key;
        if (player.ready) {
          // Mixcloud ignores load() for the mix already in the widget, so restart it instead.
          if (isLoaded) player.widget.play().then(() => player.widget.seek(0));
          else player.widget.load(key, true);
          return;
        }
        if (iframe.src) return;
        iframe.addEventListener("load", () => {
          player.widget = mixcloud.PlayerWidget(iframe);
          player.widget.ready.then(() => {
            player.ready = true;
            player.widget.events.play.on(events.play);
            player.widget.events.pause.on(events.pause);
            player.widget.events.ended.on(events.finish);
            if (player.pendingKey !== key) player.widget.load(player.pendingKey, true);
          });
        }, { once: true });
        iframe.src = `https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&mini=1&hide_artwork=1&autoplay=1&feed=${encodeURIComponent(key)}`;
      },
      getProgress: (callback) => {
        Promise.all([player.widget.getPosition(), player.widget.getDuration()])
          .then(([position, duration]) => callback(position * 1000, duration * 1000));
      },
      toggle: () => player.widget.togglePlay(),
      pause: () => {
        if (player.ready) player.widget.pause();
      },
      seekTo: (milliseconds) => player.widget.seek(milliseconds / 1000)
    };
  };

  const players = {
    soundcloud: createSoundCloudPlayer(document.querySelector("[data-player-frame='soundcloud'] iframe"), playbackEvents("soundcloud")),
    mixcloud: createMixcloudPlayer(document.querySelector("[data-player-frame='mixcloud'] iframe"), playbackEvents("mixcloud"))
  };

  // Phones (iOS Safari above all) only start audio after a tap inside the widget itself,
  // so on touch screens the provider's own player is shown in the bar instead of our controls.
  const useEmbeddedWidget = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  if (useEmbeddedWidget) shell.classList.add("is-embedded");

  const showActiveFrame = (provider) => {
    shell.querySelectorAll("[data-player-frame]").forEach((frame) => {
      frame.classList.toggle("is-active", frame.dataset.playerFrame === provider);
    });
  };

  const showPlayer = () => {
    shell.hidden = false;
    document.body.classList.add("has-player");
  };

  const loadTrack = (track) => {
    const provider = playbackProvider(track.url);
    if (state.provider && state.provider !== provider) activePlayer()?.pause();
    stopProgressTimer();
    state.currentTrack = track;
    state.provider = provider;
    state.duration = 0;
    state.position = 0;
    state.isPlaying = false;
    showActiveFrame(provider);
    showPlayer();
    updateUi();
    activePlayer()?.load(track.url);
  };

  const seekTo = (ratio) => {
    if (!isReady() || !state.duration) return;
    state.position = Math.round(Math.min(Math.max(ratio, 0), 1) * state.duration);
    activePlayer().seekTo(state.position);
    updateUi();
  };

  const togglePlayback = () => {
    if (!state.currentTrack || !isReady()) return;
    activePlayer().toggle();
  };

  toggle.addEventListener("click", togglePlayback);
  closeButton.addEventListener("click", () => {
    activePlayer()?.pause();
    shell.hidden = true;
    document.body.classList.remove("has-player");
  });
  progress.addEventListener("click", (event) => {
    const rect = progress.getBoundingClientRect();
    seekTo((event.clientX - rect.left) / rect.width);
  });
  progress.addEventListener("keydown", (event) => {
    if (!state.duration) return;
    const step = 5000;
    if (event.key === "ArrowLeft") seekTo((state.position - step) / state.duration);
    else if (event.key === "ArrowRight") seekTo((state.position + step) / state.duration);
    else if (event.key === "Home") seekTo(0);
    else if (event.key === "End") seekTo(1);
    else return;
    event.preventDefault();
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-play-url]");
    if (!button) return;
    const releaseArtwork = button.closest(".set-card")?.querySelector("img");
    const track = {
      id: button.dataset.trackId,
      title: button.dataset.trackTitle,
      url: button.dataset.playUrl,
      artwork: releaseArtwork?.currentSrc || releaseArtwork?.src || ""
    };
    if (state.currentTrack?.id === track.id && isReady()) {
      togglePlayback();
      showPlayer();
      return;
    }
    loadTrack(track);
  });
};

const initReveal = () => {
  const elements = document.querySelectorAll(".reveal");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  elements.forEach((element) => observer.observe(element));
};

const initNavigation = () => {
  const header = document.querySelector("[data-header]");
  const links = [...document.querySelectorAll(".nav-links a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setScrolledState = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  setScrolledState();
  window.addEventListener("scroll", setScrolledState, { passive: true });

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { threshold: 0.38 }
  );

  sections.forEach((section) => observer.observe(section));
};

document.addEventListener("DOMContentLoaded", () => {
  renderAbout();
  renderArtists();
  renderSets();
  renderMedia();
  renderSocialLinks();
  renderContact();
  initReveal();
  initNavigation();
  setupPlayer();
});
