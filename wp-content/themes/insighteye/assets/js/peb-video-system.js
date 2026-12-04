/**
 * Private Eye Bouncers — Advanced Performance-Optimized Video System
 * 
 * Features:
 * - IntersectionObserver lazy pause/play for ambient background loops (0% CPU when off-screen)
 * - Interactive Lightbox Modal Video Player (on-demand streaming, zero load delay)
 * - Hero video controls (Play/Pause & Mute/Unmute)
 * - Filterable Video Reels Tabs
 */

(function () {
    'use strict';

    function initAll() {
        initAmbientVideoObservers();
        initHeroVideoControls();
        initHeroCardRotator();
        initHeroTitleRotator();
        initPhotoLightbox();
        initReelFilters();
        initVideoLightbox();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }

    /**
     * 1. IntersectionObserver for Ambient Background Videos
     * Automatically pauses video when scrolled out of viewport.
     */
    function initAmbientVideoObservers() {
        var ambientVideos = document.querySelectorAll('#pebBandVideo, .peb-band-video, .peb-card-preview-video');
        if (!ambientVideos.length) return;

        // On mobile/tablet (< 900px), keep card posters static so hardware video decoders stay dedicated to the Hero video
        var isMobileViewport = window.innerWidth < 900;
        if (isMobileViewport) {
            ambientVideos.forEach(function (vid) {
                if (vid.classList.contains('peb-card-preview-video')) {
                    vid.removeAttribute('autoplay');
                    vid.preload = 'none';
                    try { vid.pause(); } catch (e) {}
                }
            });
            return;
        }

        ambientVideos.forEach(function (vid) {
            vid.muted = true;
            vid.defaultMuted = true;
            vid.setAttribute('muted', '');
            vid.setAttribute('playsinline', '');

            var attemptPlay = function () {
                if (vid.dataset.userPaused === 'true') return;
                var p = vid.play();
                if (p !== undefined) {
                    p.catch(function () {});
                }
            };

            attemptPlay();
            vid.addEventListener('canplay', attemptPlay);
            vid.addEventListener('loadedmetadata', attemptPlay);
        });

        if (!('IntersectionObserver' in window)) return;

        var videoObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var vid = entry.target;
                if (!entry.isIntersecting) {
                    if (!vid.paused && vid.dataset.userPaused !== 'true') {
                        vid.pause();
                        vid.dataset.wasPlaying = 'true';
                    }
                } else {
                    if (vid.dataset.wasPlaying === 'true' || (vid.paused && vid.dataset.userPaused !== 'true')) {
                        var playPromise = vid.play();
                        if (playPromise !== undefined) {
                            playPromise.catch(function () {});
                        }
                    }
                }
            });
        }, {
            root: null,
            threshold: 0.15
        });

        ambientVideos.forEach(function (vid) {
            videoObserver.observe(vid);
        });
    }

                    /**
     * 2. Hero Video Gallery: True Zero-Black-Screen 12-Celebrity Reel Crossfade Engine
     * Rotates infinitely across 12 authentic celebrity deployment reels from @privateeyebouncer_
     * Guaranteed 0ms black screen: outgoing video never fades until incoming is actively rendering frames.
     */
    /**
     * 2. Hero Video Gallery: True Zero-Black-Screen 12-Celebrity Reel Crossfade Engine
     * Rotates infinitely across 12 authentic celebrity deployment reels from @privateeyebouncer_
     * Synchronized Animated Lower-Third Badge: Artist Name + Deployment Role sliding from left
     * Guaranteed 0ms black screen: outgoing video never fades until incoming is actively rendering frames.
     */
    /**
     * 2. Hero Video Gallery: True Zero-Black-Screen 12-Celebrity Reel Crossfade Engine
     * Dual-Layer Presentation: Ambient Blurred Bleed + High-Definition Zoomed-Out Foreground Reel
     * Rotates infinitely across 12 authentic celebrity deployment reels from @privateeyebouncer_
     * Synchronized Animated Lower-Third Badge: Artist Name + Deployment Role sliding from left
     */
    /**
     * 2. Hero Video Gallery: True Zero-Black-Screen 12-Celebrity Reel Crossfade Engine
     * Full-Bleed Panoramic Presentation with Center Face Framing (y = 40-44%)
     * Cycles smoothly across 12 authentic celebrity deployment reels from @privateeyebouncer_
     * Minimalist Animated Lower-Third Badge: Artist Name + Deployment Role sliding from left
     */
    function initHeroVideoControls() {
        var videoA = document.getElementById('pebHeroVideoA');
        var videoB = document.getElementById('pebHeroVideoB');

        var badgeEl = document.getElementById('pebCelebrityBadge');
        var badgeArtistEl = document.getElementById('pebBadgeArtist');
        var badgeMissionEl = document.getElementById('pebBadgeMission');

        if (!videoA && !videoB) {
            var single = document.getElementById('pebHeroVid0') || document.getElementById('pebHeroVideo');
            if (single) videoA = single;
        }

        if (!videoA) return;

        var celebrityPlaylist = [
            {
                url: './wp-content/uploads/videos/hero-montage-loop-web-v2.mp4',
                src: './wp-content/uploads/videos/hero-montage-loop-web-v2.mp4',
                artist: 'AKCENT (INTERNATIONAL ICON)',
                mission: 'LIVE ARENA STAGE PERFORMANCE (ISLAMABAD)',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 18.0,
                chapters: [
                    { start: 0.0, end: 7.8, artist: 'AKCENT (INTERNATIONAL ICON)', mission: 'LIVE ARENA STAGE PERFORMANCE (ISLAMABAD)' },
                    { start: 7.8, end: 13.9, artist: 'AKCENT (INTERNATIONAL ICON)', mission: 'ARENA CROWD BARRIER & STAGE CORDON' },
                    { start: 13.9, end: 18.0, artist: 'ATIF ASLAM', mission: 'VIP CLOSE PROTECTION & NIGHT TRANSIT' }
                ]
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-01-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-01-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'SQUAD FORMATION',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-23-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-23-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'STAGE REAR GUARD',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-19-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-19-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'ARENA GATE LINEUP',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-26-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-26-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'CORRIDOR ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 6.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-35-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-35-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'BATTALION LINEUP',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 5.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-49-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-49-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'AMPHITHEATER STAGE',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.5
            },
            {
                url: './wp-content/uploads/videos/reel-talha-anjum-stage-web-v2.mp4',
                src: './wp-content/uploads/videos/reel-talha-anjum-stage-web-v2.mp4',
                artist: 'TALHA ANJUM (YOUNG STUNNERS)',
                mission: 'LIVE CONCERT STAGE CLOSE DEFENSE',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 19.64
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-03-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-03-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'STAGE LINEUP',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-29-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-29-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'NIGHT GATE POST',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 8.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-38-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-38-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'BACKSTAGE CORDON',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 8.53
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-07-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-07-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'VIP ARRIVAL ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-44-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-44-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'CROWD STAIR ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-32-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-32-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'HALLWAY ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 6.5
            },
            {
                url: './wp-content/uploads/videos/reel-mustafa-zahid.mp4',
                src: './wp-content/uploads/videos/reel-mustafa-zahid.mp4',
                artist: 'MUSTAFA ZAHID (ROXEN)',
                mission: 'PNCA LIVE STAGE CLOSE DEFENSE',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 10.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-11-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-11-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'VIP CORRIDOR ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 10.03
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-47-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-47-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'NIGHT GALA SQUAD',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 8.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-20-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-20-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'FIELD BRIEFING',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 5.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-42-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-42-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'GREEN ROOM GUARD',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-14-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-14-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'NIGHT VIP ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-24-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-24-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'STADIUM BARRIER',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-hasan-raheem-concert-web-v2.mp4',
                src: './wp-content/uploads/videos/reel-hasan-raheem-concert-web-v2.mp4',
                artist: 'HASAN RAHEEM',
                mission: 'DKP TOUR VIP ARTIST CLOSE ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 32%',
                objPos: '50% 32%',
                duration: 8.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-05-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-05-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'EVENT SECURITY',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 5.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-27-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-27-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'LOBBY TRANSIT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 6.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-36-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-36-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'SQUAD INSPECTION',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-16-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-16-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'STAGE PERIMETER',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 8.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-39-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-39-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'VIP COMPOUND GUARD',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 10.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-43-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-43-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'CONCERT STAGE WATCH',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 8.5
            },
            {
                url: './wp-content/uploads/videos/reel-shamoon-ismail-web-v2.mp4',
                src: './wp-content/uploads/videos/reel-shamoon-ismail-web-v2.mp4',
                artist: 'SHAMOON ISMAIL',
                mission: 'LIVE ARENA VIP CLOSE PROTECTION',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 28.46
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-12-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-12-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'VIP ARRIVAL ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 6.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-30-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-30-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'VENUE ENTRY PATROL',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-45-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-45-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'GARDEN VIP ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-04-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-04-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'SQUAD FORMATION',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 9.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-33-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-33-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'SQUAD CORRIDOR MARCH',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.03
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-50-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-50-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'STAGE CROWD WATCH',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 7.5
            },
            {
                url: './wp-content/uploads/videos/reel-sajjad-ali-concert-web-v2.mp4',
                src: './wp-content/uploads/videos/reel-sajjad-ali-concert-web-v2.mp4',
                artist: 'SAJJAD ALI',
                mission: 'ARENA CONCERT VIP SECURITY DETAIL',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 45%',
                objPos: '50% 45%',
                duration: 34.66
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-09-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-09-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'STAGE PROTECTION',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 5.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-40-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-40-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'VIP ESCORT DETAIL',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 10.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-18-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-18-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'STADIUM STAGE LINEUP',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 6.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-28-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-28-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'EXIT DOOR SHIELD',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 4.23
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-48-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-48-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'GALA ENTRY UNIT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 8.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-02-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-02-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'PERIMETER PATROL',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 6.0
            },
            {
                url: './wp-content/uploads/videos/reel-faisal-kapadia-live-web-v2.mp4',
                src: './wp-content/uploads/videos/reel-faisal-kapadia-live-web-v2.mp4',
                artist: 'FAISAL KAPADIA (STRINGS)',
                mission: 'PNCA CONCERT PERIMETER DEFENSE',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 45%',
                objPos: '50% 45%',
                duration: 24.83
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-15-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-15-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'GATE TRANSIT ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 10.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-25-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-25-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'STAGE RAMP WATCH',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 5.03
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-37-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-37-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'FULL UNIT POSE',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 6.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-08-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-08-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'VIP EXIT ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 9.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-41-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-41-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'PERIMETER BRIEFING',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 9.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-31-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-31-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'GATE ACCESS CHECK',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 9.0
            },
            {
                url: './wp-content/uploads/videos/reel-wedding-marquee-web-v2.mp4',
                src: './wp-content/uploads/videos/reel-wedding-marquee-web-v2.mp4',
                artist: 'PEB TACTICAL BATTALION',
                mission: 'ROYAL MARQUEE LUXURY GALA DETAIL',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 21.96
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-06-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-06-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'SQUAD BRIEFING',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 8.5
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-34-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-34-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'NIGHT EXIT ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 6.8
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-46-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-46-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'PATHWAY ESCORT',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 8.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-10-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-10-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'CROWD CONTROL',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 9.03
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-22-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-22-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'STADIUM ADVANCE',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 5.2
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-13-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-13-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'CROWD SCREENING',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 9.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-17-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-17-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'BACKSTAGE SECURITY',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 11.0
            },
            {
                url: './wp-content/uploads/videos/reel-peb-squad-21-v2.mp4',
                src: './wp-content/uploads/videos/reel-peb-squad-21-v2.mp4',
                artist: 'PEB SQUAD',
                mission: 'PERIMETER WATCH',
                tag: 'VIP ARCHIVE // PEB-SEC',
                position: '50% 54%',
                objPos: '50% 54%',
                duration: 5.0
            }
        ];

        var currentIdx = 0;
        var nextIdx = 1;
        var activeVideo = videoA;
        var bufferVideo = videoB;
        var isSwitching = false;
        var switchTimer = null;

        var configureVid = function(vid) {
            if (!vid) return;
            vid.muted = true;
            vid.defaultMuted = true;
            vid.setAttribute('muted', '');
            vid.setAttribute('playsinline', '');
            vid.playsInline = true;
            vid.style.transition = 'opacity 0.5s ease-in-out';
        };

        configureVid(videoA);
        configureVid(videoB);

        function updateBadge(item) {
            if (!badgeEl || !item) return;
            badgeEl.classList.remove('peb-badge-visible');
            badgeEl.classList.add('peb-badge-leaving');

            setTimeout(function() {
                if (badgeArtistEl) badgeArtistEl.textContent = item.artist;
                if (badgeMissionEl) badgeMissionEl.textContent = item.mission;
                badgeEl.classList.remove('peb-badge-leaving');
                void badgeEl.offsetWidth; // force reflow
                badgeEl.classList.add('peb-badge-visible');
            }, 360);
        }

        function getNextSequentialIndex(idx) {
            return (idx + 1) % celebrityPlaylist.length;
        }

        var videoPanel = document.querySelector('#pebHeroSection .peb-video-gallery-viewport') || videoA.parentElement;

        function isPanelPortrait() {
            if (!videoPanel) return window.innerWidth < window.innerHeight * 0.85;
            var rect = videoPanel.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) {
                return window.innerWidth < window.innerHeight * 0.85;
            }
            return (rect.width / rect.height) < 0.85;
        }

        function resolveSrc(item) {
            if (!item) return '';
            if (isPanelPortrait()) {
                return item.srcMobile || item.src || item.url || '';
            }
            return item.src || item.srcMobile || item.url || '';
        }
        function resolvePos(item, fallback) {
            if (!item) return fallback || '50% 54%';
            if (isPanelPortrait()) {
                return item.objPosMobile || item.posMobile || item.objPos || item.position || fallback || '50% 54%';
            }
            return item.objPos || item.position || item.objPosMobile || item.posMobile || fallback || '50% 54%';
        }

        // Initialize active video with calibrated face framing
        var initSrcA = resolveSrc(celebrityPlaylist[0]);
        videoA.preload = 'auto';
        if (initSrcA && videoA.getAttribute('src') !== initSrcA) {
            videoA.src = initSrcA;
        }
        videoA.style.objectPosition = resolvePos(celebrityPlaylist[0], '50% 54%');
        videoA.style.opacity = '1';
        videoA.style.zIndex = '2';

        if (badgeArtistEl) badgeArtistEl.textContent = celebrityPlaylist[0].artist;
        if (badgeMissionEl) badgeMissionEl.textContent = celebrityPlaylist[0].mission;
        if (badgeEl) {
            setTimeout(function() {
                badgeEl.classList.add('peb-badge-visible');
            }, 250);
        }

        var safePlay = function(vid) {
            if (!vid) return;
            var p = vid.play();
            if (p !== undefined) {
                p.catch(function() {
                    var unlock = function() {
                        if (activeVideo) activeVideo.play().catch(function() {});
                        window.removeEventListener('click', unlock);
                        window.removeEventListener('touchstart', unlock);
                        window.removeEventListener('scroll', unlock);
                    };
                    window.addEventListener('click', unlock, { once: true, passive: true });
                    window.addEventListener('touchstart', unlock, { once: true, passive: true });
                    window.addEventListener('scroll', unlock, { once: true, passive: true });
                });
            }
        };

        safePlay(videoA);

        // Prepare next sequential video into buffer
        if (videoB) {
            nextIdx = getNextSequentialIndex(0);
            var initSrcB = resolveSrc(celebrityPlaylist[nextIdx]);
            videoB.preload = 'auto';
            if (initSrcB && videoB.getAttribute('src') !== initSrcB) {
                videoB.src = initSrcB;
            }
            videoB.style.objectPosition = resolvePos(celebrityPlaylist[nextIdx], '50% 54%');
            videoB.style.opacity = '0';
            videoB.style.zIndex = '1';
        }

        function crossfadeToNext() {
            if (isSwitching) return;
            isSwitching = true;

            var incoming = (activeVideo === videoA) ? videoB : videoA;
            var outgoing = activeVideo;

            if (!incoming) {
                currentIdx = getNextSequentialIndex(currentIdx);
                outgoing.src = resolveSrc(celebrityPlaylist[currentIdx]);
                outgoing.style.objectPosition = resolvePos(celebrityPlaylist[currentIdx], '50% 54%');
                outgoing.load();
                safePlay(outgoing);
                updateBadge(celebrityPlaylist[currentIdx]);
                isSwitching = false;
                scheduleNext();
                return;
            }

            if (incoming.readyState < 2) {
                incoming.load();
            }
            try { incoming.currentTime = 0; } catch (e) {}
            safePlay(incoming);

            var transitioned = false;
            var failSafeTimer = null;
            var doCrossfade = function() {
                if (transitioned) return;
                transitioned = true;
                if (failSafeTimer) clearTimeout(failSafeTimer);

                incoming.removeEventListener('timeupdate', checkReady);
                incoming.removeEventListener('playing', doCrossfade);

                // Update lower-third badge with slide-in animation
                updateBadge(celebrityPlaylist[nextIdx]);

                // Apply incoming video focal framing & crossfade smoothly
                incoming.style.objectPosition = resolvePos(celebrityPlaylist[nextIdx], '50% 54%');
                incoming.style.zIndex = '3';
                outgoing.style.zIndex = '2';
                incoming.style.opacity = '1';

                setTimeout(function() {
                    outgoing.style.opacity = '0';
                    activeVideo = incoming;
                    bufferVideo = outgoing;
                    lastChapterIndex = -1;

                    setTimeout(function() {
                        outgoing.pause();
                        outgoing.style.zIndex = '1';

                        // Queue next sequential celebrity clip into the buffer
                        currentIdx = nextIdx;
                        nextIdx = getNextSequentialIndex(currentIdx);
                        outgoing.preload = 'auto';
                        outgoing.src = resolveSrc(celebrityPlaylist[nextIdx]);
                        outgoing.style.objectPosition = resolvePos(celebrityPlaylist[nextIdx], '50% 54%');
                        outgoing.load();

                        isSwitching = false;
                        scheduleNext();
                    }, 550);
                }, 50);
            };

            var checkReady = function() {
                if (incoming.currentTime > 0.05 && incoming.readyState >= 2) {
                    doCrossfade();
                }
            };

            incoming.addEventListener('timeupdate', checkReady);
            incoming.addEventListener('playing', doCrossfade);

            // Wait up to 3500ms on mobile networks; if still not ready, retry after a short delay rather than flashing black
            failSafeTimer = setTimeout(function() {
                if (transitioned) return;
                if (incoming.readyState >= 2) {
                    doCrossfade();
                } else {
                    incoming.removeEventListener('timeupdate', checkReady);
                    incoming.removeEventListener('playing', doCrossfade);
                    isSwitching = false;
                    if (activeVideo && activeVideo.paused) safePlay(activeVideo);
                    switchTimer = setTimeout(crossfadeToNext, 2500);
                }
            }, 3500);
        }

        function scheduleNext() {
            if (switchTimer) clearTimeout(switchTimer);
            var item = celebrityPlaylist[currentIdx];
            var dur = (item && item.duration) ? (item.duration * 1000) : 6000;
            var armed = false;
            var arm = function() {
                if (armed) return;
                armed = true;
                if (activeVideo) activeVideo.removeEventListener('playing', arm);
                if (switchTimer) clearTimeout(switchTimer);
                switchTimer = setTimeout(crossfadeToNext, dur);
            };
            if (activeVideo && !activeVideo.paused && activeVideo.readyState >= 2) {
                arm();
            } else if (activeVideo) {
                activeVideo.addEventListener('playing', arm);
                // Fallback in case autoplay is waiting for user interaction
                switchTimer = setTimeout(arm, 2500);
            } else {
                switchTimer = setTimeout(crossfadeToNext, dur);
            }
        }

        var lastChapterIndex = -1;
        function checkChapterUpdate() {
            var item = celebrityPlaylist[currentIdx];
            if (!item || !item.chapters || !activeVideo) return;
            var t = activeVideo.currentTime;
            for (var c = 0; c < item.chapters.length; c++) {
                var ch = item.chapters[c];
                if (t >= ch.start && t < ch.end) {
                    if (lastChapterIndex !== c) {
                        lastChapterIndex = c;
                        updateBadge(ch);
                    }
                    break;
                }
            }
        }

        videoA.addEventListener('timeupdate', checkChapterUpdate);
        if (videoB) {
            videoB.addEventListener('timeupdate', checkChapterUpdate);
        }

        scheduleNext();

        videoA.addEventListener('ended', crossfadeToNext);
        if (videoB) {
            videoB.addEventListener('ended', crossfadeToNext);
        }

        var lastPortraitShape = isPanelPortrait();
        function syncVideoShape() {
            var portraitNow = isPanelPortrait();
            if (portraitNow === lastPortraitShape) return;
            lastPortraitShape = portraitNow;

            if (activeVideo && celebrityPlaylist[currentIdx]) {
                var curItem = celebrityPlaylist[currentIdx];
                var newSrc = resolveSrc(curItem);
                var newPos = resolvePos(curItem, '50% 54%');
                activeVideo.style.objectPosition = newPos;
                if (newSrc && activeVideo.getAttribute('src') !== newSrc) {
                    var resumeTime = activeVideo.currentTime || 0;
                    activeVideo.src = newSrc;
                    activeVideo.load();
                    activeVideo.addEventListener('loadedmetadata', function onMeta() {
                        activeVideo.removeEventListener('loadedmetadata', onMeta);
                        if (resumeTime > 0 && resumeTime < (activeVideo.duration || Infinity)) {
                            try { activeVideo.currentTime = resumeTime; } catch (e) {}
                        }
                        safePlay(activeVideo);
                    });
                }
            }
            if (bufferVideo && celebrityPlaylist[nextIdx]) {
                var nxtItem = celebrityPlaylist[nextIdx];
                var nxtSrc = resolveSrc(nxtItem);
                bufferVideo.style.objectPosition = resolvePos(nxtItem, '50% 54%');
                if (nxtSrc && bufferVideo.getAttribute('src') !== nxtSrc) {
                    bufferVideo.src = nxtSrc;
                    bufferVideo.load();
                }
            }
        }
        if ('ResizeObserver' in window && videoPanel) {
            var shapeObserver = new ResizeObserver(syncVideoShape);
            shapeObserver.observe(videoPanel);
        }
        window.addEventListener('orientationchange', function () {
            setTimeout(syncVideoShape, 120);
        });
    }

    /**
     * 3. Video Reels Category Filter Tabs
     */
    function initReelFilters() {
        var filterBtns = document.querySelectorAll('.peb-filter-btn');
        var videoCols = document.querySelectorAll('.peb-video-col');

        if (!filterBtns.length || !videoCols.length) return;

        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var filterValue = this.getAttribute('data-filter');

                filterBtns.forEach(function (b) { b.classList.remove('active'); });
                this.classList.add('active');

                videoCols.forEach(function (col) {
                    var cardCategory = col.getAttribute('data-category');
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        col.style.display = '';
                        col.style.opacity = '0';
                        setTimeout(function () {
                            col.style.transition = 'opacity 0.35s ease';
                            col.style.opacity = '1';
                        }, 50);
                    } else {
                        col.style.display = 'none';
                    }
                });
            });
        });
    }

    /**
     * 4. Interactive Lightbox Modal Video Player
     */
    function initVideoLightbox() {
        var modal = document.getElementById('pebVideoModal');
        var modalVideo = document.getElementById('pebModalVideo');
        var modalTitle = document.getElementById('pebModalTitle');
        var modalDesc = document.getElementById('pebModalDesc');
        var closeBtn = document.getElementById('pebModalClose');

        if (!modal || !modalVideo) return;

        // Triggers: all video cards and open showreel buttons
        var triggers = document.querySelectorAll('.peb-video-card, .peb-open-modal-reel');

        triggers.forEach(function (trigger) {
            trigger.addEventListener('click', function (e) {
                e.preventDefault();

                var videoSrc = this.getAttribute('data-video-src');
                var videoTitle = this.getAttribute('data-video-title') || 'Private Eye Bouncers Tactical Deployment';
                var videoDesc = this.getAttribute('data-video-desc') || 'On-site live security deployment and crowd control operations.';

                if (!videoSrc) return;

                if (modalTitle) modalTitle.textContent = videoTitle;
                if (modalDesc) modalDesc.textContent = videoDesc;

                modalVideo.src = videoSrc;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';

                var playPromise = modalVideo.play();
                if (playPromise !== undefined) {
                    playPromise.catch(function () {});
                }
            });
        });

        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
            modalVideo.pause();
            modalVideo.removeAttribute('src');
            modalVideo.load();
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }

        // Close on backdrop click outside the modal dialog
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close on ESC key press
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    /**
     * 5. Hero Left Card Rotator:
     * - Loops across 6 authentic squad photos in the thumbnail card (.peb-thumb-slide)
     * - Loops across 3 distinct service/client highlight taglines (.peb-tagline-slide)
     * - Synchronizes indicator dots and smooth crossfade
     */
    function initHeroCardRotator() {
        var photoSlides = document.querySelectorAll('.peb-thumb-slide');
        var photoDots = document.querySelectorAll('.peb-thumb-dot');
        var taglineSlides = document.querySelectorAll('.peb-tagline-slide');
        var container = document.getElementById('pebThumbSlideshow');

        var currentPhotoIdx = 0;
        var currentTaglineIdx = 0;
        var isPaused = false;

        if (container) {
            container.addEventListener('mouseenter', function() { isPaused = true; });
            container.addEventListener('mouseleave', function() { isPaused = false; });
        }

        // Photo slideshow loop (slower, noticeable, 5.5s so user can enjoy each frame)
        if (photoSlides.length > 1) {
            setInterval(function() {
                if (isPaused) return;
                photoSlides[currentPhotoIdx].classList.remove('active');
                if (photoDots[currentPhotoIdx]) photoDots[currentPhotoIdx].classList.remove('active');

                currentPhotoIdx = (currentPhotoIdx + 1) % photoSlides.length;

                photoSlides[currentPhotoIdx].classList.add('active');
                if (photoDots[currentPhotoIdx]) photoDots[currentPhotoIdx].classList.add('active');
            }, 5500);
        }

        // Tagline rotation synchronized cleanly with #pebHeroTitleRotator inside initHeroTitleRotator()
    }

    /**
     * 6. Fullscreen Luxury Photo Lightbox Gallery
     * Opens high-resolution 6-photo gallery on demand with keyboard and thumbnail navigation.
     */
    function initPhotoLightbox() {
        var modal = document.getElementById('pebPhotoLightboxModal');
        var container = document.getElementById('pebThumbSlideshow');
        if (!modal || !container) return;

        var mainImg = document.getElementById('pebLightboxMainImg');
        var counterEl = document.getElementById('pebLightboxCounter');
        var captionEl = document.getElementById('pebLightboxCaption');
        var closeBtn = document.getElementById('pebLightboxClose');
        var prevBtn = document.getElementById('pebLightboxPrev');
        var nextBtn = document.getElementById('pebLightboxNext');
        var thumbsBar = document.getElementById('pebLightboxThumbsBar');

        // EXCLUSIVELY 6 AUTHENTIC REAL DEPLOYMENT PHOTOS (ZERO REEL/VIDEO SNAPSHOTS)
        var photos = [
            { src: './wp-content/uploads/real-photos/stage-close-protection.webp', caption: 'VIP Stage Close Protection Lineup' },
            { src: './wp-content/uploads/real-photos/concert-stage-guard.webp', caption: 'Concert Stage Barrier Defense Squad' },
            { src: './wp-content/uploads/real-photos/pnca-live-squad.webp', caption: 'PNCA Auditorium Bouncer Squad' },
            { src: './wp-content/uploads/real-photos/hotel-ballroom-squad.webp', caption: 'Luxury Hotel Ballroom VIP Security Squad' },
            { src: './wp-content/uploads/real-photos/islamabad-eat-scanners.webp', caption: 'Islamabad Event Access Control & Metal Detectors' },
            { src: './wp-content/uploads/real-photos/luxury-gala-red-carpet.webp', caption: 'Red Carpet High-Profile VIP Protocol Squad' }
        ];

        var activeIndex = 0;

        // Build 6 minimal thumbnail buttons dynamically with lazy loading
        if (thumbsBar) {
            thumbsBar.innerHTML = '';
            photos.forEach(function(item, idx) {
                var btn = document.createElement('button');
                btn.className = 'peb-lightbox-thumb-btn' + (idx === 0 ? ' active' : '');
                btn.setAttribute('data-index', idx);
                btn.setAttribute('title', item.caption);
                var img = document.createElement('img');
                img.src = item.src;
                img.alt = item.caption;
                img.loading = 'lazy';
                btn.appendChild(img);
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    updateLightboxView(idx);
                });
                thumbsBar.appendChild(btn);
            });
        }

        function updateLightboxView(idx) {
            if (idx < 0) idx = photos.length - 1;
            if (idx >= photos.length) idx = 0;
            activeIndex = idx;

            if (mainImg) {
                mainImg.style.opacity = '0';
                setTimeout(function() {
                    mainImg.src = photos[activeIndex].src;
                    mainImg.style.opacity = '1';
                }, 100);
            }

            if (counterEl) {
                var cur = (activeIndex + 1 < 10 ? '0' : '') + (activeIndex + 1);
                var tot = (photos.length < 10 ? '0' : '') + photos.length;
                counterEl.textContent = cur + ' / ' + tot;
            }

            if (captionEl) {
                captionEl.textContent = photos[activeIndex].caption;
            }

            if (thumbsBar) {
                var allThumbs = thumbsBar.querySelectorAll('.peb-lightbox-thumb-btn');
                var activeThumb = null;
                allThumbs.forEach(function(btn, i) {
                    if (i === activeIndex) {
                        btn.classList.add('active');
                        activeThumb = btn;
                    } else {
                        btn.classList.remove('active');
                    }
                });
                if (activeThumb) {
                    activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }
            }
        }

        function openModal(initialIdx) {
            updateLightboxView(initialIdx !== undefined ? initialIdx : 0);
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }

        container.addEventListener('click', function(e) {
            var activeSlide = container.querySelector('.peb-thumb-slide.active');
            var idx = activeSlide ? parseInt(activeSlide.getAttribute('data-index') || '0', 10) : 0;
            openModal(idx);
        });

        if (closeBtn) closeBtn.addEventListener('click', closeModal);

        var backdrop = modal.querySelector('.peb-lightbox-backdrop');
        if (backdrop) backdrop.addEventListener('click', closeModal);

        if (prevBtn) {
            prevBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                updateLightboxView(activeIndex - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                updateLightboxView(activeIndex + 1);
            });
        }

        document.addEventListener('keydown', function(e) {
            if (!modal.classList.contains('active')) return;
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowLeft') updateLightboxView(activeIndex - 1);
            if (e.key === 'ArrowRight') updateLightboxView(activeIndex + 1);
        });
    }

    /**
     * 7. Hero Title Services Rotator
     * Alternates the core service headlines every 4.5 seconds with smooth cubic-bezier motion.
     */
    function initHeroTitleRotator() {
        var titleSlides = document.querySelectorAll('#pebHeroTitleRotator .peb-title-slide');
        var taglineSlides = document.querySelectorAll('#pebTaglineRotator .peb-tagline-slide');
        var ticks = document.querySelectorAll('#pebRotatorTicks .peb-rotator-tick');
        var leftPanel = document.querySelector('#pebHeroSection .peb-hero-left-content');
        var total = Math.max(titleSlides.length, taglineSlides.length);
        if (total <= 1) return;

        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) return;

        var currentIdx = 0;
        var paused = false;

        if (leftPanel) {
            leftPanel.addEventListener('mouseenter', function() { paused = true; });
            leftPanel.addEventListener('mouseleave', function() { paused = false; });
            leftPanel.addEventListener('focusin', function() { paused = true; });
            leftPanel.addEventListener('focusout', function() { paused = false; });
        }

        function setSlide(idx) {
            if (titleSlides[currentIdx]) titleSlides[currentIdx].classList.remove('active');
            if (taglineSlides[currentIdx]) taglineSlides[currentIdx].classList.remove('active');
            if (ticks[currentIdx]) ticks[currentIdx].classList.remove('active');

            currentIdx = idx % total;

            if (titleSlides[currentIdx]) titleSlides[currentIdx].classList.add('active');
            if (taglineSlides[currentIdx]) taglineSlides[currentIdx].classList.add('active');
            if (ticks[currentIdx]) ticks[currentIdx].classList.add('active');
        }

        setInterval(function() {
            if (paused) return;
            setSlide((currentIdx + 1) % total);
        }, 5800);
    }
})();
