/* Auto Lyrics 官网 · 交互：中英文切换、明暗主题、灯箱预览、版本号自动获取 */
(function () {
  "use strict";

  var RELEASES_API = "https://api.github.com/repos/dhy0302/AutoLyrics/releases/latest";
  var RELEASE_TTL = 5 * 60 * 1000;

  var I18N = {
    zh: {
      meta: {
        title: "Auto Lyrics｜安卓自动逐字歌词",
        description:
          "Auto Lyrics 是一款开源、免费的安卓自动歌词工具：读取系统播放状态，从五个内置源择优取词，在桌面悬浮窗与 App 内逐字高亮。不绑定播放器，凡是走 MediaSession 的都能用。",
        ogTitle: "Auto Lyrics｜安卓自动逐字歌词",
        ogDescription: "不绑定播放器，读取系统播放状态，把歌词逐字贴在桌面上。开源、免费、2.3 MB。"
      },
      nav: {
        skip: "跳到正文",
        brandAria: "Auto Lyrics 首页",
        download: "下载",
        docs: "文档",
        feedback: "反馈",
        navAria: "主导航",
        themeAria: "切换明暗主题",
        langAria: "切换到英文"
      },
      hero: {
        titleHtml: "歌词随声，<br />逐字可见",
        desc: "不绑定播放器的开源安卓自动歌词工具",
        cta: "下载 Auto Lyrics",
        cap: "歌词页 · 流光背景与逐字染色",
        zoomAria: "放大查看歌词页",
        imgAlt: "Auto Lyrics 歌词页：流光背景上的逐字高亮歌词"
      },
      why: {
        title: "为什么还需要 Auto Lyrics",
        intro:
          "Spotify 的歌词只停留在它的应用里：版式固定、逐字覆盖有限、切出应用就没了。Auto Lyrics 把歌词从播放器里解放出来，贴在你使用的任何地方。",
        spotifyTitle: "Spotify 自带歌词",
        spotifyNote: "只覆盖 Spotify 应用内播放",
        autoNote: "不绑定播放器，歌词跟着你走",
        label1: "歌词页",
        label2: "逐字歌词",
        label3: "悬浮窗",
        label4: "播放范围",
        bad1: "版式固定，字号、字色、背景都不能改，也没有随封面变化的流光效果。",
        bad2: "逐字显示仅覆盖部分曲库、语言与地区；本地文件和其他播放器的歌拿不到逐字时间轴。",
        bad3: "没有系统级桌面悬浮歌词，切到别的 App 歌词就跟着消失。",
        bad4: "只服务 Spotify 自身播放的歌曲，无法给其他音乐 App 配歌词。",
        good1: "封面驱动流光背景与字色，字号、透明度、逐字开关与高亮位置都能按习惯调。",
        good2:
          "QQ、网易云、酷狗、酷我、Lrclib 五源择优，有逐字就卡拉 OK 式擦亮，没有退回整行；200 / 100 / 50 ms 与全局偏移可调。",
        good3: "独立悬浮窗跨应用常驻，七项工具栏、透明背景，锁定时只剩歌词且整窗点击穿透。",
        good4: "读取系统 MediaSession，任何走 MediaSession 的音乐 App 和本地文件都能用，不绑定播放器。"
      },
      download: {
        heading: "在你的设备上听",
        all: "全部版本与安装说明",
        group1: "手机与平板",
        req: "系统要求",
        reqNote: "Android 8.0（API 26）+ · 通用单包 · 无 native 库",
        pkg: "安装包",
        pkgDynamic: "release 约 {size} MB · v{name} build {code}",
        pkgDynamicNoSize: "release · v{name} build {code}",
        pkgStatic: "release 约 2.3 MB · v1.20.14 build 305",
        allVersions: "全部历史版本",
        group2: "播放来源与显示",
        source: "播放来源",
        sourceNote: "任何走 MediaSession 的音乐 App，无需切换播放器",
        display: "三处显示",
        displayNote: "App 内歌词页 · 桌面悬浮窗 · 通知栏歌曲信息",
        quick: "快速开始",
        quickLink: "三步权限"
      },
      dev: {
        title: "从 2026 年起，持续打磨逐字同步",
        intro:
          "切到别的 App 后歌词停在退出时的那一句？把前台服务、看门狗和电池优化逐一排查，才定位到进程被系统冻结。兼容旧文件标签、验证切歌封面归属、测试八轮阈值打分，这些遇到过的问题，都为下一版留下了可以复用的测试经验。",
        history: "查看更新日志",
        storyTitle: "用真机验证后台保活",
        storyBody:
          "后台服务与歌词通知共用同一个 ID，通知栏始终只有一条。每隔三秒巡检关键协程，哪一路停摆就单独重启哪一路；取词失败按 3 / 10 / 30 / 60 / 120 秒退避重试，网络恢复后无需任何操作即可补上。",
        storyLink: "了解后台自愈",
        storyCap: "通知栏展开态：歌曲信息与两个快捷按钮",
        storyCaption: "通知栏只显示歌曲信息，展开即两个快捷按钮。",
        storyZoomAria: "放大查看通知栏",
        storyAlt: "通知栏展开：歌名与歌手、开关桌面歌词、锁定/解锁",
        d1Title: "五源择优，不绑定播放器",
        d1Body:
          "QQ、网易云、酷狗、酷我、Lrclib 全部内置。歌名 0.55 + 歌手 0.25 + 时长 0.20，八轮递降阈值全局取最高分。",
        d1Link: "了解歌词源",
        d2Title: "独立时钟，三档时间精度",
        d2Body:
          "有逐字数据就做卡拉 OK 式擦亮，没有退回整行。200 / 100 / 50 ms 三档可选，全局偏移 −3000 ~ +3000 ms。",
        d2Link: "了解逐字同步",
        d3Title: "封面驱动的流光与字色",
        d3Body:
          "封面降采样到小 buffer，三层错位旋转、网格形变、提浓模糊后铺屏；歌词字色随封面而变，每首歌都不一样。"
      },
      screens: {
        title: "歌词页与桌面悬浮窗",
        s1Title: "点开任意一行，跳到那一句",
        s1Body:
          "高亮行固定在屏幕从上往下 7/16（43.75%）处，点任意一行可跳到对应时间，手动滑动松手后 1.5 秒恢复跟随。重取期间旧歌词淡化而不闪空，拿不到逐字数据就退回整行高亮。",
        s1Link: "了解歌词页",
        s1Cap: "流光背景与随封面变化的字色",
        s1Caption: "字色随封面而变，每首歌都不一样。",
        s1ZoomAria: "放大查看歌词页流光与字色",
        s1Alt: "歌词页：流光背景与随封面变化的歌词字色",
        s2Title: "切到别的应用，歌词仍贴在桌面上",
        s2Body:
          "桌面悬浮窗独立成层，不依赖 App 在前台。底部工具栏七项：A− / 字号 / A+ / 逐字 / 颜色 / 透明 / 锁定。锁定时只剩歌词、整窗点击穿透；解锁入口在通知栏和设置里。",
        s2Link: "了解桌面歌词",
        s2Fig1Cap: "桌面悬浮窗 · 完整形态与七项工具栏",
        s2Fig1Caption: "桌面悬浮窗 · 完整形态",
        s2Fig1ZoomAria: "放大查看悬浮窗",
        s2Fig1Alt: "桌面悬浮窗未锁定：标题行、歌词与七项工具栏",
        s2Fig2Cap: "桌面悬浮窗 · 透明背景与 HSV 色轮",
        s2Fig2Caption: "透明背景与颜色面板",
        s2Fig2ZoomAria: "放大查看透明与色轮",
        s2Fig2Alt: "桌面悬浮窗透明背景与颜色面板"
      },
      oss: {
        title: "五源取词、开源组件与真实反馈",
        storyTitle: "站在开源肩上的 Auto Lyrics",
        storyBody:
          "从语言到界面、从网络到封面，每个环节都站在成熟的开源项目上。8 个核心依赖全部 Apache-2.0，GitHub 合计 152,983 stars；共使用 22 个开源项目，合计 302,175 stars。向开源社区致敬！",
        storyLink: "查看致谢与许可",
        storyCap:
          "设置一级目录：外观、歌词源、监听范围、歌手别名、取词引擎、高级、关于",
        storyCaption: "设置一级目录",
        storyAlt: "设置一级目录",
        storyZoomAria: "放大查看设置目录",
        d1Title: "对不上拍子？把过程摊开看",
        d1Body:
          "歌词页右下角「歌词源」圆钮进入排查页：逐字时间轴诊断、每个源的成败与原因、候选得分、手填重搜与「选用」锁定，都能边播边看。",
        d2Title: "真实用户怎么说",
        d2Body:
          "「兄弟你这个悬浮窗歌词太好用了……想看歌词的时候直接看就行了，牛逼啊」——来自 QQ 群「Lyricist New Start」的真实反馈。",
        d2Link: "查看反馈截图"
      },
      voices: {
        title: "真实用户反馈",
        link: "反馈问题或建议",
        cap1a: "QQ 群里的分享帖",
        cap1b: "群友回应",
        cap1aZoomAria: "放大查看分享帖",
        cap1bZoomAria: "放大查看群友回应",
        cap1aAlt: "QQ 群中分享 Auto Lyrics 的帖子",
        cap1bAlt: "群友点赞与回应",
        caption1: "QQ 群「Lyricist New Start」分享帖与群友回应 · 2026-10",
        cap2a: "用户反馈（上）",
        cap2b: "用户反馈（下）",
        cap2aZoomAria: "放大查看用户反馈上",
        cap2bZoomAria: "放大查看用户反馈下",
        cap2aAlt: "用户反馈：悬浮窗歌词太好用了",
        cap2bAlt: "用户反馈续：字体与歌词源",
        caption2: "用户实拍反馈与后续对话 · 2026-12-18"
      },
      footer: {
        about: "关于",
        related: "相关",
        license: "GPL-3.0 许可 ↗",
        docs: "使用文档 ↗",
        copy: "© Copyright 2026 Auto Lyrics"
      },
      lightbox: {
        label: "图片预览",
        close: "关闭预览"
      }
    },
    en: {
      meta: {
        title: "Auto Lyrics | Automatic Word-by-Word Lyrics for Android",
        description:
          "Auto Lyrics is an open-source, free Android lyrics tool: it reads system playback state, picks the best match from five built-in sources, and highlights lyrics word by word in a floating window and in-app screen. No player lock-in — any app using MediaSession works.",
        ogTitle: "Auto Lyrics | Automatic Word-by-Word Lyrics for Android",
        ogDescription:
          "No player lock-in. Reads system playback state and puts word-by-word lyrics on your desktop. Open source, free, 2.3 MB."
      },
      nav: {
        skip: "Skip to content",
        brandAria: "Auto Lyrics home",
        download: "Download",
        docs: "Docs",
        feedback: "Feedback",
        navAria: "Main navigation",
        themeAria: "Toggle light and dark theme",
        langAria: "Switch to Chinese"
      },
      hero: {
        titleHtml: "Lyrics in sync,<br />word by word",
        desc: "An open-source Android lyrics tool that works with any player",
        cta: "Download Auto Lyrics",
        cap: "Lyrics screen · flowing backdrop and album-driven colors",
        zoomAria: "Enlarge the lyrics screen",
        imgAlt: "Auto Lyrics lyrics screen: word-by-word highlighting over a flowing album-art backdrop"
      },
      why: {
        title: "Why Auto Lyrics",
        intro:
          "Spotify keeps lyrics inside its own app: a fixed layout, limited word-by-word coverage, and nothing once you switch away. Auto Lyrics sets lyrics free from any single player.",
        spotifyTitle: "Spotify's built-in lyrics",
        spotifyNote: "Only inside the Spotify app",
        autoNote: "No player lock-in — lyrics go where you go",
        label1: "Lyrics screen",
        label2: "Word-by-word",
        label3: "Floating window",
        label4: "Playback scope",
        bad1:
          "Fixed layout — font size, colors and background can't be changed, with no cover-driven ambient backdrop.",
        bad2:
          "Word-by-word reveal is limited to selected catalogs, languages and regions; local files and other players have no word timing.",
        bad3: "No system-level floating lyrics — switch to another app and the lyrics disappear.",
        bad4: "Only covers what plays inside Spotify, with no lyrics for other music apps.",
        good1:
          "Album-art-driven flowing backdrop and lyric colors; adjustable size, opacity, word sync and active-line position.",
        good2:
          "Five built-in sources (QQ Music, NetEase Cloud, Kugou, Kuwo, Lrclib); karaoke-style sweeping when timing exists, whole-line fallback otherwise. 200 / 100 / 50 ms ticks and global offset.",
        good3:
          "An independent layer that stays across apps, with seven controls, transparent background and click-through lock mode.",
        good4:
          "Reads system MediaSession — any music app or local file that reports playback state works, with no player lock-in."
      },
      download: {
        heading: "Listen on your devices",
        all: "All versions and installation guides",
        group1: "Phones and tablets",
        req: "Requirements",
        reqNote: "Android 8.0 (API 26)+ · universal APK · no native libraries",
        pkg: "Package",
        pkgDynamic: "release ~{size} MB · v{name} build {code}",
        pkgDynamicNoSize: "release · v{name} build {code}",
        pkgStatic: "release ~2.3 MB · v1.20.14 build 305",
        allVersions: "All versions",
        group2: "Playback sources and display",
        source: "Playback source",
        sourceNote: "Any music app using MediaSession — no need to switch players",
        display: "Three places to show lyrics",
        displayNote: "In-app lyrics screen · floating desktop window · notification song info",
        quick: "Quick start",
        quickLink: "Three permission steps"
      },
      dev: {
        title: "Refining word-by-word sync since 2026",
        intro:
          "Switch to another app and the lyrics freeze on the last line? Walking through the foreground service, watchdog, and battery optimization pinpointed a frozen process. Old file tags, cover ownership after track changes, and eight rounds of threshold scoring — every issue left reusable test cases for the next release.",
        history: "View the changelog",
        storyTitle: "Background playback, tested on real devices",
        storyBody:
          "The background service and lyrics notification share one ID, so there is always a single notification. Key coroutines are checked every three seconds and restarted individually if stalled. Failed lookups back off at 3 / 10 / 30 / 60 / 120 seconds, then recover automatically when the network returns.",
        storyLink: "Read about background self-healing",
        storyCap: "Expanded notification: track info and two quick actions",
        storyCaption: "The notification shows only track info; expand it for two quick actions.",
        storyZoomAria: "Enlarge the notification panel",
        storyAlt: "Expanded notification: song title and artist, desktop lyrics toggle, lock/unlock",
        d1Title: "Five lyric sources, no player lock-in",
        d1Body:
          "QQ Music, NetEase Cloud, Kugou, Kuwo, and Lrclib are all built in. Title 0.55 + artist 0.25 + duration 0.20, with eight descending threshold passes picking the highest global score.",
        d1Link: "Learn about lyric sources",
        d2Title: "Independent clock, three timing resolutions",
        d2Body:
          "Word-level timing drives karaoke-style sweeping, falling back to whole-line highlighting when unavailable. Choose 200 / 100 / 50 ms ticks and a global offset of −3000 to +3000 ms.",
        d2Link: "Learn about word-by-word sync",
        d3Title: "Cover art drives the glow and text color",
        d3Body:
          "Album art is downsampled into a small buffer, then layered with offset rotation, mesh distortion, saturation and blur. Lyric colors adapt to the cover, so every song looks different."
      },
      screens: {
        title: "Lyrics screen and floating desktop window",
        s1Title: "Tap any line to jump to that moment",
        s1Body:
          "The active line sits at 7/16 (43.75%) from the top. Tap any line to seek, and following resumes 1.5 seconds after you let go of a manual scroll. Old lyrics fade gently while refetching, falling back to line highlighting when word timing is unavailable.",
        s1Link: "Explore the lyrics screen",
        s1Cap: "Flowing backdrop and cover-driven lyric colors",
        s1Caption: "Lyric colors adapt to the cover — every song looks different.",
        s1ZoomAria: "Enlarge the flowing lyrics screen",
        s1Alt: "Lyrics screen: flowing backdrop and lyric colors drawn from the album cover",
        s2Title: "Lyrics stay on your desktop, even in other apps",
        s2Body:
          "The floating window is an independent layer that works without the app in front. Seven bottom controls: A− / size / A+ / word sync / color / opacity / lock. Locked mode shows lyrics only and passes all touches through; unlock from the notification or settings.",
        s2Link: "Learn about desktop lyrics",
        s2Fig1Cap: "Floating window · full controls",
        s2Fig1Caption: "Floating window · full controls",
        s2Fig1ZoomAria: "Enlarge the floating window",
        s2Fig1Alt: "Unlocked floating window: title line, lyrics and seven bottom controls",
        s2Fig2Cap: "Floating window · transparent background and HSV color wheel",
        s2Fig2Caption: "Transparent background and color panel",
        s2Fig2ZoomAria: "Enlarge the transparency and color panel",
        s2Fig2Alt: "Floating window with transparent background and color panel"
      },
      oss: {
        title: "Five sources, open-source foundations, real feedback",
        storyTitle: "Built on the shoulders of open source",
        storyBody:
          "From language and UI to networking and cover art, every part builds on mature open-source projects. All 8 core dependencies are Apache-2.0, totaling 152,983 GitHub stars; 22 open-source projects in all, with 302,175 stars. Salute to the open-source community!",
        storyLink: "Credits and licenses",
        storyCap:
          "Settings: Appearance, Lyric Sources, Monitoring Scope, Artist Aliases, Lookup Engine, Advanced, About",
        storyCaption: "Main settings menu",
        storyAlt: "Main settings menu",
        storyZoomAria: "Enlarge the settings menu",
        d1Title: "Out of sync? See every step",
        d1Body:
          "Tap the \"Lyric Source\" button at the bottom right of the lyrics screen for diagnostics: word-level timeline checks, per-source results and reasons, candidate scores, manual search and locked selection — all while playback continues.",
        d2Title: "What users say",
        d2Body:
          "\"Bro, your floating lyrics are so good… whenever I want to see the lyrics I just look, awesome!\" — real feedback from the QQ group \"Lyricist New Start\".",
        d2Link: "See user feedback"
      },
      voices: {
        title: "Real user feedback",
        link: "Report an issue or suggest a feature",
        cap1a: "Shared post in a QQ group",
        cap1b: "Replies from group members",
        cap1aZoomAria: "Enlarge the shared post",
        cap1bZoomAria: "Enlarge the group replies",
        cap1aAlt: "Post sharing Auto Lyrics in a QQ group",
        cap1bAlt: "Likes and replies from group members",
        caption1: "Shared in the QQ group \"Lyricist New Start\" and replies · 2026-10",
        cap2a: "User feedback (part 1)",
        cap2b: "User feedback (part 2)",
        cap2aZoomAria: "Enlarge user feedback, part 1",
        cap2bZoomAria: "Enlarge user feedback, part 2",
        cap2aAlt: "User feedback: the floating lyrics are great",
        cap2bAlt: "Follow-up on font and lyric sources",
        caption2: "User photos and follow-up conversation · 2026-12-18"
      },
      footer: {
        about: "About",
        related: "Related",
        license: "GPL-3.0 License ↗",
        docs: "Documentation ↗",
        copy: "© Copyright 2026 Auto Lyrics"
      },
      lightbox: {
        label: "Image preview",
        close: "Close preview"
      }
    }
  };

  function get(key, lang) {
    var parts = key.split(".");
    var node = I18N[lang];
    for (var i = 0; i < parts.length; i++) {
      if (!node) return "";
      node = node[parts[i]];
    }
    return typeof node === "string" ? node : "";
  }

  function storedLang() {
    try {
      var v = localStorage.getItem("al-lang");
      if (v === "zh" || v === "en") return v;
    } catch (e) {}
    return null;
  }

  function initialLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q === "zh" || q === "zh-CN" || q === "cn") return "zh";
    if (q === "en") return "en";
    var saved = storedLang();
    if (saved) return saved;
    return (navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
  }

  function syncUrl(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === "en") url.searchParams.set("lang", "en");
      else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {}
  }

  var release = null;
  var currentLang = "zh";
  var langBtn = document.querySelector("[data-lang-toggle]");
  var lbCap = document.getElementById("lightbox-cap");
  var lb = document.getElementById("lightbox");
  var activeTrigger = null;

  function applyLanguage(lang) {
    currentLang = lang;
    var dict = I18N[lang];
    var root = document.documentElement;
    root.lang = lang === "en" ? "en" : "zh-CN";

    document.title = dict.meta.title;
    setMeta('meta[name="description"]', "content", dict.meta.description);
    setMeta('meta[property="og:title"]', "content", dict.meta.ogTitle);
    setMeta('meta[property="og:description"]', "content", dict.meta.ogDescription);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = get(el.getAttribute("data-i18n"), lang);
      if (value) el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var value = get(el.getAttribute("data-i18n-html"), lang);
      if (value) el.innerHTML = value;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(/[|,]/).forEach(function (pair) {
        var idx = pair.indexOf(":");
        if (idx < 0) return;
        var attr = pair.slice(0, idx).trim();
        var value = get(pair.slice(idx + 1).trim(), lang);
        if (value) el.setAttribute(attr, value);
      });
    });
    document.querySelectorAll("[data-zh-href][data-en-href]").forEach(function (el) {
      el.setAttribute("href", lang === "en" ? el.getAttribute("data-en-href") : el.getAttribute("data-zh-href"));
    });
    document.querySelectorAll("[data-caption-key]").forEach(function (el) {
      var cap = get(el.getAttribute("data-caption-key"), lang);
      if (cap) el.setAttribute("data-caption", cap);
    });

    if (langBtn) {
      langBtn.setAttribute("aria-label", dict.nav.langAria);
      langBtn.setAttribute("title", dict.nav.langAria);
    }
    document.querySelectorAll("[data-lang-opt]").forEach(function (el) {
      el.classList.toggle("is-active", el.getAttribute("data-lang-opt") === lang);
    });

    /* 灯箱若处于打开状态，同步刷新说明文字 */
    if (lb && !lb.hidden && lbCap && activeTrigger) {
      var cap = get(activeTrigger.getAttribute("data-caption-key"), lang);
      lbCap.textContent = cap || "";
      lbImg.alt = cap || "";
    }

    try { localStorage.setItem("al-lang", lang); } catch (e) {}
    syncUrl(lang);
    if (release) renderRelease();
    else {
      document.querySelectorAll("[data-release-info]").forEach(function (el) {
        el.textContent = get("download.pkgStatic", lang);
      });
    }
  }

  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  /* ---------- 版本号自动获取（GitHub Releases，失败回退静态文案） ---------- */
  function renderRelease() {
    if (!release) return;
    var tpl = release.sizeMb
      ? get("download.pkgDynamic", currentLang)
      : get("download.pkgDynamicNoSize", currentLang);
    if (!tpl) return;
    var text = tpl
      .replace("{size}", release.sizeMb || "")
      .replace("{name}", release.name)
      .replace("{code}", release.code);
    document.querySelectorAll("[data-release-info]").forEach(function (el) {
      el.textContent = text;
    });
  }

  function loadRelease() {
    if (!window.fetch) return;
    var cached = null;
    try {
      var raw = sessionStorage.getItem("al-release");
      if (raw) cached = JSON.parse(raw);
      if (cached && Date.now() - cached.at < RELEASE_TTL) {
        release = cached.data;
        renderRelease();
        return;
      }
    } catch (e) {}
    fetch(RELEASES_API, { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) {
        var tag = (j.tag_name || "").replace(/^v/, "");
        var m = tag.match(/^([\d.]+)-build(\d+)$/);
        if (!m) return;
        var sizeMb = "";
        (j.assets || []).forEach(function (a) {
          if (/-release\.apk$/.test(a.name || "")) {
            sizeMb = (Math.round((a.size / 1024 / 1024) * 10) / 10).toFixed(1);
          }
        });
        release = { name: m[1], code: m[2], sizeMb: sizeMb };
        renderRelease();
        try {
          sessionStorage.setItem("al-release", JSON.stringify({ at: Date.now(), data: release }));
        } catch (e) {}
      })
      .catch(function () { /* 保留 HTML 里的静态回退版本号 */ });
  }

  /* ---------- 语言切换（可点具体选项，也可点按钮切换） ---------- */
  if (langBtn) {
    langBtn.addEventListener("click", function (e) {
      var opt = e.target && e.target.closest ? e.target.closest("[data-lang-opt]") : null;
      var target = opt ? opt.getAttribute("data-lang-opt") : (currentLang === "zh" ? "en" : "zh");
      if (target !== currentLang) applyLanguage(target);
    });
  }

  /* ---------- 明暗主题（同 Salt Player 的切换按钮） ---------- */
  var themeBtn = document.querySelector(".theme-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var dark = document.documentElement.classList.toggle("dark");
      try { localStorage.setItem("al-theme", dark ? "dark" : "light"); } catch (e) {}
    });
  }

  /* ---------- 灯箱 ---------- */
  var lbImg = document.getElementById("lightbox-img");
  var lbClose = lb ? lb.querySelector(".lightbox__close") : null;
  var lastFocus = null;

  function openLightbox(btn) {
    if (!lb) return;
    lastFocus = document.activeElement;
    activeTrigger = btn;
    var src = btn.getAttribute("data-lightbox");
    var cap = get(btn.getAttribute("data-caption-key"), currentLang) || btn.getAttribute("data-caption") || "";
    lbImg.src = src;
    lbImg.alt = cap || "";
    lbCap.textContent = cap || "";
    lb.hidden = false;
    document.documentElement.style.overflow = "hidden";
    lbClose && lbClose.focus();
  }
  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    lbImg.src = "";
    activeTrigger = null;
    document.documentElement.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus();
  }

  document.querySelectorAll("[data-lightbox]").forEach(function (btn) {
    btn.addEventListener("click", function () { openLightbox(btn); });
  });
  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLightbox();
    });
    lbClose && lbClose.addEventListener("click", closeLightbox);
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  applyLanguage(initialLang());
  loadRelease();
})();
