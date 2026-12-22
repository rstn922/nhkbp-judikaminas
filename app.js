/**
 * Spatial Feed — Ultra-Smooth 60/120fps Google Drive 3D Editorial Showcase
 * - Virtualized 11-Slot 3D Wing & Flat View Carousel (handles 600+ photos at 120fps)
 * - Direct lh3.googleusercontent.com CDN delivery (CORS-safe + multi-step fallback)
 * - Chunked Lazy Grid Gallery with Instant Filename Search
 * - Dual-Mode Modal: Crisp High-Res Original Photo (Landscape & Portrait) +
 *   Signature Pop-Art Halftone Glitch & Multi-Direction Editorial Collage
 */

(() => {
  'use strict';

  /* =========================================================================
     1. Configuration & Google Drive Photo Normalization
     ========================================================================= */
  const RAW_CFG = window.GDRIVE_GALLERY_CONFIG || {};
  const URL_PARAMS = new URLSearchParams(window.location.search);

  const FOLDER_ID = (URL_PARAMS.get('folder') || RAW_CFG.folderId || '17xeIINI5coDZSjtPEQ3f0XBCLvSwLgCL').trim();
  const API_KEY = (URL_PARAMS.get('key') || RAW_CFG.apiKey || '').trim();
  const FOLDER_URL = `https://drive.google.com/drive/folders/${FOLDER_ID}`;
  const FOLDER_TITLE = RAW_CFG.folderTitle || 'NATAL NHKBP MINAS 2026';
  const CLIENT_BRAND_NAME = RAW_CFG.brandMasthead || 'NATAL';
  const AUTHOR_HANDLE = RAW_CFG.authorHandle || 'nhkbp.minas';
  const LOCATION_LABEL = RAW_CFG.locationLabel || FOLDER_TITLE;

  const MOOD_PRESETS = [
    { mood1: 'rgba(226, 178, 166, 0.34)', mood2: 'rgba(218, 206, 190, 0.26)', scene: 'indoor-bright' },
    { mood1: 'rgba(214, 166, 144, 0.32)', mood2: 'rgba(186, 198, 218, 0.24)', scene: 'indoor-moody' },
    { mood1: 'rgba(234, 204, 134, 0.32)', mood2: 'rgba(174, 202, 232, 0.28)', scene: 'outdoor-bright' },
    { mood1: 'rgba(224, 174, 158, 0.32)', mood2: 'rgba(214, 198, 186, 0.25)', scene: 'indoor-moody' },
    { mood1: 'rgba(188, 196, 224, 0.32)', mood2: 'rgba(222, 180, 172, 0.24)', scene: 'indoor-dark' },
    { mood1: 'rgba(236, 134, 124, 0.30)', mood2: 'rgba(234, 184, 144, 0.26)', scene: 'indoor-dark' },
    { mood1: 'rgba(156, 198, 238, 0.32)', mood2: 'rgba(236, 206, 126, 0.26)', scene: 'outdoor-bright' },
    { mood1: 'rgba(230, 192, 158, 0.34)', mood2: 'rgba(218, 174, 178, 0.24)', scene: 'indoor-bright' },
  ];

  function buildDriveUrls(driveId) {
    const safeId = encodeURIComponent(driveId);
    return {
      gridUrl: `https://lh3.googleusercontent.com/d/${safeId}=w420`,
      image: `https://lh3.googleusercontent.com/d/${safeId}=w720`,
      hdUrl: `https://lh3.googleusercontent.com/d/${safeId}=w2048`,
      fallbackGrid: `https://drive.google.com/thumbnail?id=${safeId}&sz=w420`,
      fallbackThumb: `https://drive.google.com/thumbnail?id=${safeId}&sz=w720`,
      fallbackHd: `https://drive.google.com/thumbnail?id=${safeId}&sz=w2048`,
      fallbackDirect: `https://drive.google.com/uc?export=view&id=${safeId}`,
      downloadUrl: `https://drive.google.com/uc?export=download&id=${safeId}`,
      driveViewUrl: `https://drive.google.com/file/d/${safeId}/view`,
    };
  }

  function buildPostsFromFiles(files) {
    const totalCount = files.length;
    const padLen = Math.max(2, String(totalCount).length);
    return files.map((file, index) => {
      const mood = MOOD_PRESETS[index % MOOD_PRESETS.length];
      const urls = buildDriveUrls(file.id);
      const numLabel = String(index + 1).padStart(padLen, '0');
      const shortName = file.name || `PHOTO_${numLabel}.JPG`;
      const dateStr = file.date ? ` · ${file.date}` : '';
      return {
        id: index,
        driveId: file.id,
        file: shortName,
        date: file.date || '',
        author: AUTHOR_HANDLE,
        location: `${LOCATION_LABEL}${dateStr}`,
        caption: `${shortName} — ${FOLDER_TITLE}`,
        tag: `${numLabel} / ${totalCount}`,
        ...urls,
        face: { x: 50, y: 36 },
        zoomBox: 1.9,
        scene: mood.scene,
        mood1: mood.mood1,
        mood2: mood.mood2,
        liked: false,
        saved: false,
      };
    });
  }

  let POSTS = buildPostsFromFiles(Array.isArray(RAW_CFG.files) ? RAW_CFG.files : []);
  let TOTAL = POSTS.length;

  /* =========================================================================
     2. 16 Editorial Collage Themes & Templates (Cycled Across All Drive Photos)
     ========================================================================= */
  const EDITORIAL_THEMES = [
    { title: 'ephemeral',    line1: 'Moments held in warm light',  line2: 'Celebration framed in memory',  stamp: '@NATAL.01____', serial: '01289502026' },
    { title: 'reverie',      line1: 'Joyful gathering in harmony', line2: 'Echoes of a festive evening',   stamp: '@LIGHT.02____', serial: '02410702026' },
    { title: 'serenity',     line1: 'Peaceful glow across the hall',line2: 'Stories preserved in focus',   stamp: '@GRACE.03____', serial: '03921402026' },
    { title: 'radiance',     line1: 'Warm smiles in every corner', line2: 'Held gently in still frames',   stamp: '@SHINE.04____', serial: '04182202026' },
    { title: 'silhouette',   line1: 'Candlelight and quiet poise', line2: 'Timeless portraits in grain',   stamp: '@FRAME.05____', serial: '05639002026' },
    { title: 'solstice',     line1: 'December brightness in bloom',line2: 'Golden warmth across the night',stamp: '@GLOW.06_____', serial: '06741102026' },
    { title: 'nocturne',     line1: 'Festive ornaments after dusk',line2: 'Calm grace in luminous tone',   stamp: '@DUSK.07_____', serial: '07852902026' },
    { title: 'starlight',    line1: 'Shimmering notes of praise',  line2: 'A flash frozen in celebration', stamp: '@STAR.08_____', serial: '08364102026' },
    { title: 'harmony',      line1: 'Voices lifted in fellowship', line2: 'Together beneath warm lights',  stamp: '@CHOIR.09____', serial: '09521802026' },
    { title: 'kinetic',      line1: 'Candid laughter mid-motion',  line2: 'Captured cleanly in the frame', stamp: '@MOMENT.10___', serial: '10473302026' },
    { title: 'heritage',     line1: 'Tradition woven with joy',    line2: 'Classic warmth reimagined',     stamp: '@MINAS.11____', serial: '11904402026' },
    { title: 'ethereal',     line1: 'Soft brilliance in the air',  line2: 'Breathing in festive wonder',   stamp: '@AIR.12______', serial: '12651702026' },
    { title: 'timeless',     line1: 'Portraits shared with heart', line2: 'Poetic grace in every line',    stamp: '@STORY.13____', serial: '13782002026' },
    { title: 'afterglow',    line1: 'Warm lamps on December eve',  line2: 'Soft luster after sundown',     stamp: '@AMBER.14____', serial: '14290502026' },
    { title: 'daybreak',     line1: 'Bright hope for the season',  line2: 'Radiant and unforgettable',     stamp: '@HOPE.15_____', serial: '15813402026' },
    { title: 'jubilee',      line1: 'Warm glow along the sanctuary',line2: 'Final frame in soft gold',     stamp: '@NHKBP.16____', serial: '16942802026' },
  ];

  const LAYOUT_TEMPLATES = [
    {
      stampPos: { left: '53%', top: '45.5%', fromX: '80px', fromY: '-40px' },
      boxes: [
        { srcOffset: 5,  left: '4%',   top: '21%', width: '25%', height: '11%',  zoomMode: 'face',  tone: 'rose', z: 16, fromX: '-165px', fromY: '-90px', fromRot: '-8deg',  delay: 0.16 },
        { srcOffset: 2,  left: '3.5%', top: '34%', width: '19%', height: '14%',  zoomMode: 'upper', tone: 'noir', z: 15, fromX: '-190px', fromY: '25px',  fromRot: '-10deg', delay: 0.25 },
        { srcOffset: 7,  left: '56%',  top: '48%', width: '39%', height: '18%',  zoomMode: 'face',  tone: 'rose', z: 18, fromX: '210px',  fromY: '-25px', fromRot: '6deg',   delay: 0.22 },
        { srcOffset: 10, left: '63%',  top: '74%', width: '17%', height: '22%',  zoomMode: 'upper', tone: 'rose', z: 15, fromX: '80px',   fromY: '180px', fromRot: '9deg',   delay: 0.36 },
        { srcOffset: 14, left: '75%',  top: '67%', width: '16.5%', height: '18%', zoomMode: 'face', tone: 'noir', z: 19, fromX: '175px',  fromY: '135px', fromRot: '-7deg',  delay: 0.44 },
        { srcOffset: 3,  left: '3%',   top: '87%', width: '46%', height: '10.5%', zoomMode: 'face', tone: 'rose', z: 17, fromX: '-135px', fromY: '150px', fromRot: '-4deg',  delay: 0.32 },
      ],
      stars: [
        { type: 'burst12',  left: '2.5%', top: '18%',  size: '13.5cqw', fromX: '-110px', fromY: '-90px', fromRot: '-55deg', delay: 0.22 },
        { type: 'diamond4', left: '78%',  top: '86%',  size: '13cqw',   fromX: '115px',  fromY: '115px', fromRot: '45deg',  delay: 0.42 },
      ],
      pixels: [
        { left: '84%', top: '24%', fromX: '110px', fromY: '-55px', delay: 0.30 },
        { left: '12%', top: '50%', fromX: '-100px', fromY: '35px', delay: 0.38 },
      ],
      barcode: { left: '93.2%', top: '77%', height: '19.5%', fromX: '90px', fromY: '45px', delay: 0.46 },
      typo: { left: '3%', top: '72.5%', align: 'left', fromX: '-120px', fromY: '60px', delay: 0.28 },
    },
    {
      stampPos: { left: '5%', top: '19.5%', fromX: '-85px', fromY: '-35px' },
      boxes: [
        { srcOffset: 15, left: '4.5%', top: '22%', width: '25%', height: '27%', zoomMode: 'upper', tone: 'rose', z: 16, fromX: '-190px', fromY: '-70px', fromRot: '-9deg', delay: 0.16 },
        { srcOffset: 6,  left: '17%',  top: '44%', width: '20%', height: '15%', zoomMode: 'face',  tone: 'noir', z: 19, fromX: '-155px', fromY: '95px',  fromRot: '9deg',  delay: 0.26 },
        { srcOffset: 2,  left: '62%',  top: '20%', width: '33%', height: '14%', zoomMode: 'upper', tone: 'rose', z: 17, fromX: '195px',  fromY: '-85px', fromRot: '6deg',  delay: 0.20 },
        { srcOffset: 8,  left: '68%',  top: '56%', width: '27%', height: '19%', zoomMode: 'full',  tone: 'noir', z: 17, fromX: '185px',  fromY: '65px',  fromRot: '-7deg', delay: 0.34 },
        { srcOffset: 4,  left: '7%',   top: '80%', width: '40%', height: '14%', zoomMode: 'face',  tone: 'rose', z: 18, fromX: '-145px', fromY: '150px', fromRot: '-5deg', delay: 0.40 },
      ],
      stars: [
        { type: 'diamond4', left: '82%', top: '36%', size: '12.5cqw', fromX: '120px', fromY: '-40px', fromRot: '55deg', delay: 0.30 },
        { type: 'burst12',  left: '3%',  top: '68%', size: '14cqw',   fromX: '-120px', fromY: '85px', fromRot: '-60deg', delay: 0.38 },
      ],
      pixels: [
        { left: '34%', top: '22%', fromX: '-55px', fromY: '-90px', delay: 0.30 },
        { left: '84%', top: '78%', fromX: '110px', fromY: '60px',  delay: 0.42 },
      ],
      barcode: { left: '1.8%', top: '52%', height: '18%', fromX: '-90px', fromY: '15px', delay: 0.44 },
      typo: { left: '53%', top: '79%', align: 'right', fromX: '130px', fromY: '90px', delay: 0.32 },
    },
    {
      stampPos: { left: '53%', top: '18.5%', fromX: '95px', fromY: '-45px' },
      boxes: [
        { srcOffset: 3,  left: '52%',  top: '21%', width: '43%', height: '17%', zoomMode: 'face',  tone: 'rose', z: 17, fromX: '200px',  fromY: '-95px', fromRot: '7deg',   delay: 0.16 },
        { srcOffset: 13, left: '5%',   top: '20%', width: '21%', height: '17%', zoomMode: 'face',  tone: 'noir', z: 16, fromX: '-170px', fromY: '-105px',fromRot: '-10deg', delay: 0.22 },
        { srcOffset: 11, left: '72%',  top: '43%', width: '23%', height: '27%', zoomMode: 'upper', tone: 'rose', z: 18, fromX: '190px',  fromY: '35px',  fromRot: '8deg',   delay: 0.30 },
        { srcOffset: 1,  left: '4.5%', top: '76%', width: '35%', height: '18%', zoomMode: 'upper', tone: 'noir', z: 17, fromX: '-160px', fromY: '145px', fromRot: '-6deg',  delay: 0.36 },
        { srcOffset: 6,  left: '49%',  top: '84%', width: '44%', height: '11.5%',zoomMode: 'face', tone: 'rose', z: 19, fromX: '145px',  fromY: '160px', fromRot: '4deg',   delay: 0.42 },
      ],
      stars: [
        { type: 'diamond4', left: '29%', top: '21%', size: '11.5cqw', fromX: '-80px', fromY: '-110px', fromRot: '-45deg', delay: 0.26 },
        { type: 'burst12',  left: '59%', top: '69%', size: '13.5cqw', fromX: '120px', fromY: '80px',   fromRot: '65deg',  delay: 0.40 },
      ],
      pixels: [
        { left: '41%', top: '26%', fromX: '15px',  fromY: '-100px', delay: 0.32 },
        { left: '8%',  top: '42%', fromX: '-110px',fromY: '20px',   delay: 0.36 },
      ],
      barcode: { left: '93.2%', top: '72%', height: '20%', fromX: '90px', fromY: '55px', delay: 0.46 },
      typo: { left: '6%', top: '38%', align: 'left', fromX: '-130px', fromY: '45px', delay: 0.30 },
    },
    {
      stampPos: { left: '5%', top: '42.5%', fromX: '-90px', fromY: '0px' },
      boxes: [
        { srcOffset: 5,  left: '5%',   top: '21%', width: '31%', height: '15%', zoomMode: 'face',  tone: 'rose', z: 17, fromX: '-190px', fromY: '-90px', fromRot: '-7deg', delay: 0.16 },
        { srcOffset: 10, left: '4.5%', top: '45%', width: '28%', height: '27%', zoomMode: 'upper', tone: 'noir', z: 18, fromX: '-205px', fromY: '40px',  fromRot: '-9deg', delay: 0.24 },
        { srcOffset: 14, left: '68%',  top: '46%', width: '27%', height: '16%', zoomMode: 'face',  tone: 'rose', z: 17, fromX: '195px',  fromY: '15px',  fromRot: '8deg',  delay: 0.30 },
        { srcOffset: 12, left: '53%',  top: '72%', width: '21%', height: '17%', zoomMode: 'face',  tone: 'noir', z: 16, fromX: '65px',   fromY: '175px', fromRot: '-8deg', delay: 0.36 },
        { srcOffset: 1,  left: '67%',  top: '78%', width: '24%', height: '17%', zoomMode: 'face',  tone: 'rose', z: 20, fromX: '175px',  fromY: '145px', fromRot: '7deg',  delay: 0.44 },
      ],
      stars: [
        { type: 'burst12',  left: '79%', top: '22%', size: '13.5cqw', fromX: '115px', fromY: '-95px', fromRot: '60deg',  delay: 0.28 },
        { type: 'diamond4', left: '36%', top: '76%', size: '12cqw',   fromX: '-45px', fromY: '125px', fromRot: '-45deg', delay: 0.40 },
      ],
      pixels: [
        { left: '72%', top: '37%', fromX: '95px',  fromY: '-30px', delay: 0.32 },
        { left: '10%', top: '86%', fromX: '-100px',fromY: '95px',  delay: 0.42 },
      ],
      barcode: { left: '93%', top: '66%', height: '21%', fromX: '90px', fromY: '65px', delay: 0.46 },
      typo: { left: '5%', top: '74.5%', align: 'left', fromX: '-125px', fromY: '75px', delay: 0.32 },
    },
    {
      stampPos: { left: '61%', top: '19%', fromX: '95px', fromY: '-45px' },
      boxes: [
        { srcOffset: 3,  left: '66%',  top: '21.5%', width: '28%', height: '29%', zoomMode: 'upper', tone: 'rose', z: 16, fromX: '195px',  fromY: '-85px', fromRot: '9deg',   delay: 0.16 },
        { srcOffset: 11, left: '4%',   top: '22%',   width: '32%', height: '13%', zoomMode: 'face',  tone: 'noir', z: 17, fromX: '-190px', fromY: '-90px', fromRot: '-6deg',  delay: 0.22 },
        { srcOffset: 8,  left: '5%',   top: '71%',   width: '22%', height: '23%', zoomMode: 'full',  tone: 'noir', z: 15, fromX: '-145px', fromY: '165px', fromRot: '-10deg', delay: 0.32 },
        { srcOffset: 1,  left: '22%',  top: '78%',   width: '23%', height: '17%', zoomMode: 'face',  tone: 'rose', z: 19, fromX: '-45px',  fromY: '185px', fromRot: '8deg',   delay: 0.40 },
        { srcOffset: 9,  left: '70%',  top: '63%',   width: '24%', height: '30%', zoomMode: 'upper', tone: 'noir', z: 17, fromX: '185px',  fromY: '125px', fromRot: '-7deg',  delay: 0.38 },
      ],
      stars: [
        { type: 'diamond4', left: '44%', top: '57%', size: '11.5cqw', fromX: '-60px', fromY: '85px',  fromRot: '45deg',  delay: 0.30 },
        { type: 'burst12',  left: '54%', top: '82%', size: '14cqw',   fromX: '90px',  fromY: '130px', fromRot: '-60deg', delay: 0.44 },
      ],
      pixels: [
        { left: '53%', top: '23%', fromX: '65px',  fromY: '-90px', delay: 0.28 },
        { left: '12%', top: '56%', fromX: '-95px', fromY: '35px',  delay: 0.36 },
      ],
      barcode: { left: '2.2%', top: '39%', height: '21%', fromX: '-90px', fromY: '-25px', delay: 0.44 },
      typo: { left: '10%', top: '42%', align: 'left', fromX: '-120px', fromY: '-40px', delay: 0.24 },
    },
    {
      stampPos: { left: '58%', top: '19%', fromX: '85px', fromY: '-45px' },
      boxes: [
        { srcOffset: 5,  left: '5%',   top: '21%', width: '28%', height: '18%', zoomMode: 'face',  tone: 'rose', z: 17, fromX: '-185px', fromY: '-95px', fromRot: '-8deg',  delay: 0.16 },
        { srcOffset: 12, left: '60%',  top: '21.5%',width: '34%', height: '14%',zoomMode: 'face',  tone: 'noir', z: 16, fromX: '195px',  fromY: '-90px', fromRot: '7deg',   delay: 0.22 },
        { srcOffset: 2,  left: '4.5%', top: '65%', width: '25%', height: '27%', zoomMode: 'full',  tone: 'noir', z: 18, fromX: '-190px', fromY: '120px', fromRot: '-9deg',  delay: 0.30 },
        { srcOffset: 15, left: '70%',  top: '62%', width: '24%', height: '22%', zoomMode: 'upper', tone: 'rose', z: 17, fromX: '185px',  fromY: '95px',  fromRot: '9deg',   delay: 0.36 },
        { srcOffset: 10, left: '34%',  top: '84%', width: '38%', height: '11.5%',zoomMode: 'face', tone: 'rose', z: 19, fromX: '10px',   fromY: '170px', fromRot: '-4deg',  delay: 0.42 },
      ],
      stars: [
        { type: 'burst12',  left: '37%', top: '20%', size: '13.5cqw', fromX: '-25px', fromY: '-115px', fromRot: '-50deg', delay: 0.26 },
        { type: 'diamond4', left: '80%', top: '85%', size: '12.5cqw', fromX: '120px', fromY: '120px',  fromRot: '50deg',  delay: 0.44 },
      ],
      pixels: [
        { left: '84%', top: '42%', fromX: '110px', fromY: '0px',  delay: 0.32 },
        { left: '12%', top: '46%', fromX: '-105px',fromY: '15px', delay: 0.38 },
      ],
      barcode: { left: '2%', top: '42%', height: '20%', fromX: '-90px', fromY: '0px', delay: 0.46 },
      typo: { left: '33%', top: '67%', align: 'left', fromX: '80px', fromY: '80px', delay: 0.32 },
    },
  ];

  /* =========================================================================
     3. DOM References
     ========================================================================= */
  const rootStyle = document.documentElement.style;
  const appShell = document.getElementById('appShell');
  const stageEl = document.getElementById('carouselStage');
  const trackEl = document.getElementById('cardsTrack');
  const slideCounterEl = document.getElementById('slideCounter');
  const folderTitleLabel = document.getElementById('folderTitleLabel');
  const driveFolderLink = document.getElementById('driveFolderLink');
  const openGridBtn = document.getElementById('openGridBtn');
  const dockDotsEl = document.getElementById('dockDots');
  const dockScrubberWrap = document.getElementById('dockScrubberWrap');
  const dockScrubber = document.getElementById('dockScrubber');
  const dockFileLabel = document.getElementById('dockFileLabel');
  const activeCaptionAuthorEl = document.getElementById('activeCaptionAuthor');
  const activeCaptionTextEl = document.getElementById('activeCaptionText');
  const gestureHintEl = document.getElementById('gestureHint');
  const replayBtn = document.getElementById('replayBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const mobilePrevBtn = document.getElementById('mobilePrevBtn');
  const mobileNextBtn = document.getElementById('mobileNextBtn');
  const modePerspectiveBtn = document.getElementById('modePerspective');
  const modeFlatBtn = document.getElementById('modeFlat');
  const modeGridBtn = document.getElementById('modeGrid');
  const storiesBar = document.getElementById('storiesBar');

  const gridViewPanel = document.getElementById('gridViewPanel');
  const gridSearchInput = document.getElementById('gridSearchInput');
  const gridSearchClear = document.getElementById('gridSearchClear');
  const gridCountLabel = document.getElementById('gridCountLabel');
  const gridBackBtn = document.getElementById('gridBackBtn');
  const gridScrollArea = document.getElementById('gridScrollArea');
  const gridContainer = document.getElementById('gridContainer');
  const gridEmptyState = document.getElementById('gridEmptyState');
  const gridSentinel = document.getElementById('gridSentinel');

  const editorialModal = document.getElementById('editorialModal');
  const editorialBackdrop = document.getElementById('editorialBackdrop');
  const editorialCloseBtn = document.getElementById('editorialCloseBtn');
  const editorialBadge = document.getElementById('editorialBadge');
  const modalModeHdBtn = document.getElementById('modalModeHd');
  const modalModeEditorialBtn = document.getElementById('modalModeEditorial');
  const modalDownloadBtn = document.getElementById('modalDownloadBtn');
  const modalDriveBtn = document.getElementById('modalDriveBtn');
  const modalPrevBtn = document.getElementById('modalPrevBtn');
  const modalNextBtn = document.getElementById('modalNextBtn');

  const hdPhotoFrame = document.getElementById('hdPhotoFrame');
  const hdPreviewImg = document.getElementById('hdPreviewImg');
  const hdFullImg = document.getElementById('hdFullImg');

  const editorialPoster = document.getElementById('editorialPoster');
  const posterFaceStage = document.getElementById('posterFaceStage');
  const faceOriginalImg = document.getElementById('faceOriginalImg');
  const faceHalftoneCanvas = document.getElementById('faceHalftoneCanvas');
  const faceBlushPatch = document.getElementById('faceBlushPatch');
  const faceInkContours = document.getElementById('faceInkContours');
  const glitchLayerR = document.getElementById('glitchLayerR');
  const glitchLayerC = document.getElementById('glitchLayerC');
  const posterCollageLayer = document.getElementById('posterCollageLayer');

  /* =========================================================================
     4. State & Responsive Geometry Metrics
     ========================================================================= */
  const state = {
    position: 0,
    targetPosition: 0,
    velocity: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragStartPos: 0,
    dragLockedAxis: null,
    dragSamples: [],
    lastActiveIndex: -1,

    mode: 'perspective',
    lastCarouselMode: 'perspective',
    perspectiveBlend: 1,
    targetPerspectiveBlend: 1,

    isEntering: true,
    entranceStartTime: 0,
    entranceDuration: 1080,

    rafId: null,
    lastFrameTime: 0,

    modalOpen: false,
    modalClosing: false,
    modalView: 'hd',
    modalPostIndex: 0,
    modalSourceRect: null,
    modalTimers: [],
    modalLoadToken: 0,

    metrics: {
      isMobile: false,
      cardW: 216,
      cardH: 352,
      bezel: 6,
      topZone: 72,
      botZone: 74,
      wingAngleDeg: 25,
      perspectivePx: 980,
      dragPixelsPerCard: 250,
    },
  };

  const ENTRANCE_VECTORS = {
    '-3': { dx: -340, dy: 85, dz: -110, rotZ: -14, scale: 0.80, delay: 200 },
    '-2': { dx: -255, dy: -155, dz: -85, rotZ: -12, scale: 0.82, delay: 150 },
    '-1': { dx: -185, dy: 170, dz: -65, rotZ: 9, scale: 0.85, delay: 95 },
    '0':  { dx: 0,    dy: -140, dz: -55, rotZ: 0,  scale: 0.88, delay: 50  },
    '1':  { dx: 185,  dy: -165, dz: -65, rotZ: -9, scale: 0.85, delay: 95 },
    '2':  { dx: 255,  dy: 165, dz: -85, rotZ: 12, scale: 0.82, delay: 150 },
    '3':  { dx: 340,  dy: -85, dz: -110, rotZ: 14, scale: 0.80, delay: 200 },
  };

  /* =========================================================================
     5. Helper Math, Safe Image Fallback Loader & 256-Sample 3D Wing LUT
     ========================================================================= */
  const clamp = (val, min, max) => (val < min ? min : val > max ? max : val);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (t) => {
    const x = clamp(t, 0, 1);
    return x * x * (3 - 2 * x);
  };
  const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
  const easeOutQuint = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 5);
  const mod = (n, m) => (m <= 0 ? 0 : ((n % m) + m) % m);
  const toEven = (n) => Math.round(n / 2) * 2;

  function formatCounter(index) {
    if (TOTAL <= 0) return '0 / 0';
    const padLen = Math.max(2, String(TOTAL).length);
    return `${String(index + 1).padStart(padLen, '0')} / ${String(TOTAL).padStart(padLen, '0')}`;
  }

  function getWrappedOffset(cardIndex, currentPos) {
    if (TOTAL <= 1) return 0;
    let diff = cardIndex - currentPos;
    const half = TOTAL / 2;
    diff = (((diff + half) % TOTAL) + TOTAL) % TOTAL - half;
    return diff;
  }

  /**
   * Loads an <img> with referrerpolicy="no-referrer" and automatic fallback URLs,
   * guarded by a generation counter so recycled virtual slots never race.
   */
  function loadImageWithFallback(imgEl, urls, onSuccess, onAllFailed) {
    const gen = (imgEl._loadGen || 0) + 1;
    imgEl._loadGen = gen;
    imgEl.referrerPolicy = 'no-referrer';

    let attempt = 0;
    const tryNext = () => {
      if (imgEl._loadGen !== gen) return;
      if (attempt >= urls.length) {
        if (onAllFailed) onAllFailed();
        return;
      }
      const nextUrl = urls[attempt++];
      imgEl.onload = () => {
        if (imgEl._loadGen !== gen) return;
        if (onSuccess) onSuccess(nextUrl);
      };
      imgEl.onerror = () => {
        if (imgEl._loadGen !== gen) return;
        tryNext();
      };
      imgEl.src = nextUrl;
    };

    tryNext();
  }

  const LUT_SIZE = 256;
  const LUT_MAX_D = 3.6;
  const lut3DX = new Float32Array(LUT_SIZE + 1);
  const lut3DZ = new Float32Array(LUT_SIZE + 1);
  const lut3DRot = new Float32Array(LUT_SIZE + 1);
  const lutFlatX = new Float32Array(LUT_SIZE + 1);

  function rebuildPoseLUT() {
    const { cardW, wingAngleDeg, bezel, isMobile } = state.metrics;
    const bezelClearance = bezel + (isMobile ? 8 : 9);
    const outerGap3D = isMobile ? 11 : 9;
    const outerGapFlat = isMobile ? 12 : 18;
    const maxAngleRad = (wingAngleDeg * Math.PI) / 180;

    let x3D = 0;
    let z3D = 0;
    let xFlat = 0;
    const du = LUT_MAX_D / LUT_SIZE;

    lut3DX[0] = 0;
    lut3DZ[0] = 0;
    lut3DRot[0] = 0;
    lutFlatX[0] = 0;

    for (let i = 1; i <= LUT_SIZE; i++) {
      const uMid = (i - 0.5) * du;
      const uEnd = i * du;
      const gapWeight = smoothstep((uMid - 0.5) / 0.5);

      const step3D = cardW + lerp(bezelClearance * 1.4, outerGap3D, gapWeight);
      const stepFlat = cardW + lerp(bezelClearance * 1.45, outerGapFlat, gapWeight);

      const theta = maxAngleRad * smoothstep(uMid / 0.86);
      x3D += step3D * Math.cos(theta) * du;
      z3D += step3D * Math.sin(theta) * du;
      xFlat += stepFlat * du;

      lut3DX[i] = x3D;
      lut3DZ[i] = z3D;
      lut3DRot[i] = wingAngleDeg * smoothstep(uEnd / 0.86);
      lutFlatX[i] = xFlat;
    }
  }

  function sampleCardPose(d, pBlend) {
    const sign = d < 0 ? -1 : 1;
    const absD = Math.abs(d);
    const fIdx = clamp((absD / LUT_MAX_D) * LUT_SIZE, 0, LUT_SIZE - 0.0001);
    const idx = fIdx | 0;
    const frac = fIdx - idx;

    const x3D = lerp(lut3DX[idx], lut3DX[idx + 1], frac);
    const z3D = lerp(lut3DZ[idx], lut3DZ[idx + 1], frac);
    const rot3D = lerp(lut3DRot[idx], lut3DRot[idx + 1], frac);
    const xFlat = lerp(lutFlatX[idx], lutFlatX[idx + 1], frac);

    const x = sign * lerp(xFlat, x3D, pBlend);
    const z = z3D * pBlend;
    const rotY = -sign * rot3D * pBlend;
    const scale = lerp(1, 0.96, smoothstep(absD / 1.2) * (1 - pBlend));

    const maxVisible = state.metrics.isMobile ? 1.55 : 2.15;
    let opacity = 1;
    if (absD > maxVisible) {
      opacity = clamp(1 - (absD - maxVisible) / 0.55, 0, 1);
    }

    return { x, z, rotY, scale, opacity };
  }

  /* =========================================================================
     6. On-Demand CORS-Safe Pop-Art Halftone Engine (Computed Only on Editorial)
     ========================================================================= */
  const halftoneCache = new Map();
  const halftonePending = new Set();
  const HALFTONE_W = 510;
  const HALFTONE_H = 680;
  const MAX_HALFTONE_CACHE = 24;

  function drawCoverImage(ctx, img, targetW, targetH) {
    const srcW = img.naturalWidth || targetW;
    const srcH = img.naturalHeight || targetH;
    const scale = Math.max(targetW / srcW, targetH / srcH);
    const drawW = srcW * scale;
    const drawH = srcH * scale;
    const dx = (targetW - drawW) * 0.5;
    const dy = (targetH - drawH) * 0.35;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  }

  function buildHalftoneOffscreen(postIndex, onReady) {
    const post = POSTS[postIndex];
    if (!post) return;
    const cacheKey = post.driveId;

    if (halftoneCache.has(cacheKey)) {
      if (onReady) onReady(halftoneCache.get(cacheKey));
      return;
    }
    if (halftonePending.has(cacheKey)) return;
    halftonePending.add(cacheKey);

    const renderFromImage = (img, allowPixelRead) => {
      halftonePending.delete(cacheKey);
      const W = HALFTONE_W;
      const H = HALFTONE_H;
      const outCanvas = document.createElement('canvas');
      outCanvas.width = W;
      outCanvas.height = H;
      const oCtx = outCanvas.getContext('2d');

      try {
        if (!allowPixelRead) throw new Error('fallback-filter');
        const sampleCanvas = document.createElement('canvas');
        sampleCanvas.width = W;
        sampleCanvas.height = H;
        const sCtx = sampleCanvas.getContext('2d');
        drawCoverImage(sCtx, img, W, H);
        const pixelData = sCtx.getImageData(0, 0, W, H).data;

        const hist = new Uint32Array(256);
        const totalSamples = (W * H) >> 2;
        for (let i = 0; i < pixelData.length; i += 16) {
          const l = (0.299 * pixelData[i] + 0.587 * pixelData[i + 1] + 0.114 * pixelData[i + 2]) | 0;
          hist[l]++;
        }
        let acc = 0, pLow = 12, pHigh = 235;
        for (let i = 0; i < 256; i++) {
          acc += hist[i];
          if (acc >= totalSamples * 0.07) { pLow = i; break; }
        }
        acc = 0;
        for (let i = 255; i >= 0; i--) {
          acc += hist[i];
          if (acc >= totalSamples * 0.06) { pHigh = i; break; }
        }
        const span = Math.max(48, pHigh - pLow);

        oCtx.fillStyle = '#ffffff';
        oCtx.fillRect(0, 0, W, H);

        oCtx.save();
        oCtx.globalAlpha = 0.28;
        oCtx.filter = 'grayscale(1) contrast(1.22) brightness(1.12)';
        drawCoverImage(oCtx, img, W, H);
        oCtx.restore();

        const subX = (post.face.x / 100) * W;
        const subY = (post.face.y / 100) * H;
        const step = 3.3;
        const cosA = Math.SQRT1_2;
        const sinA = Math.SQRT1_2;
        const cx = W * 0.5;
        const cy = H * 0.5;
        const diag = Math.ceil(Math.hypot(W, H) * 0.54);

        oCtx.fillStyle = '#141418';
        oCtx.beginPath();
        const accentDots = [];

        for (let gy = -diag; gy <= diag; gy += step) {
          for (let gx = -diag; gx <= diag; gx += step) {
            const px = (cx + gx * cosA - gy * sinA) | 0;
            const py = (cy + gx * sinA + gy * cosA) | 0;
            if (px < 0 || px >= W || py < 0 || py >= H) continue;

            const idx = (py * W + px) * 4;
            const r = pixelData[idx];
            const g = pixelData[idx + 1];
            const b = pixelData[idx + 2];

            const rawLum = 0.299 * r + 0.587 * g + 0.114 * b;
            let lum = clamp((rawLum - pLow) / span, 0, 1);
            const dSub = Math.hypot((px - subX) / (W * 0.55), (py - subY) / (H * 0.52));
            lum = clamp((lum - 0.5) * 1.24 + 0.52, 0.03, 0.96);

            if (lum > 0.95) continue;

            const darkness = 1 - lum;
            const radius = Math.pow(darkness, 0.84) * (step * 0.62);
            if (radius < 0.28) continue;

            if (r - b > 34 && r > 120 && dSub < 0.48) {
              accentDots.push(px, py, radius);
            } else {
              oCtx.moveTo(px + radius, py);
              oCtx.arc(px, py, radius, 0, Math.PI * 2);
            }
          }
        }
        oCtx.fill();

        if (accentDots.length > 0) {
          oCtx.fillStyle = '#5a222d';
          oCtx.beginPath();
          for (let i = 0; i < accentDots.length; i += 3) {
            oCtx.moveTo(accentDots[i] + accentDots[i + 2], accentDots[i + 1]);
            oCtx.arc(accentDots[i], accentDots[i + 1], accentDots[i + 2], 0, Math.PI * 2);
          }
          oCtx.fill();
        }
      } catch (_) {
        oCtx.fillStyle = '#ffffff';
        oCtx.fillRect(0, 0, W, H);
        oCtx.filter = 'grayscale(1) contrast(1.65) brightness(1.08)';
        drawCoverImage(oCtx, img, W, H);
        oCtx.filter = 'none';
      }

      if (halftoneCache.size >= MAX_HALFTONE_CACHE) {
        const oldestKey = halftoneCache.keys().next().value;
        halftoneCache.delete(oldestKey);
      }
      halftoneCache.set(cacheKey, outCanvas);
      if (onReady) onReady(outCanvas);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => renderFromImage(img, true);
    img.onerror = () => {
      const fallbackImg = new Image();
      fallbackImg.referrerPolicy = 'no-referrer';
      fallbackImg.onload = () => renderFromImage(fallbackImg, false);
      fallbackImg.onerror = () => halftonePending.delete(cacheKey);
      fallbackImg.src = post.fallbackThumb;
    };
    img.src = post.image;
  }

  function renderHalftoneToCanvas(postIndex) {
    faceHalftoneCanvas.width = HALFTONE_W;
    faceHalftoneCanvas.height = HALFTONE_H;
    const ctx = faceHalftoneCanvas.getContext('2d');
    ctx.clearRect(0, 0, HALFTONE_W, HALFTONE_H);

    buildHalftoneOffscreen(postIndex, (cachedCanvas) => {
      if (state.modalOpen && state.modalView === 'editorial' && state.modalPostIndex === postIndex) {
        ctx.clearRect(0, 0, HALFTONE_W, HALFTONE_H);
        ctx.drawImage(cachedCanvas, 0, 0);
      }
    });
  }

  /* =========================================================================
     7. Editorial Collage Blueprints
     ========================================================================= */
  const STAR_SVGS = {
    burst12: `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <polygon points="50,2 57,31 74,7 64,34 93,23 68,43 98,50 68,57 93,77 64,66 74,93 57,69 50,98 43,69 26,93 36,66 7,77 32,57 2,50 32,43 7,23 36,34 26,7 43,31"/>
      </svg>
    `,
    diamond4: `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path d="M50 2 C55 34 66 45 98 50 C66 55 55 66 50 98 C45 66 34 55 2 50 C34 45 45 34 50 2 Z"/>
      </svg>
    `,
  };

  function getPostBlueprint(postIndex) {
    const post = POSTS[postIndex];
    const theme = EDITORIAL_THEMES[postIndex % EDITORIAL_THEMES.length];
    const tpl = LAYOUT_TEMPLATES[postIndex % LAYOUT_TEMPLATES.length];
    const fx = post.face.x;
    const fy = post.face.y;

    const blushLeft = clamp(fx + (postIndex % 2 === 0 ? -18 : 4), 6, 68);
    const blushTop = clamp(fy + 3, 18, 70);

    const cx = Math.round((fx / 100) * 400);
    const cy = Math.round((fy / 100) * 533);
    const rX = 96;
    const rY = 128;
    const inkContours = `
      <path d="M${cx - rX} ${cy - 40} C${cx - rX - 38} ${cy + 12} ${cx - rX - 32} ${cy + 86} ${cx - rX + 8} ${cy + rY}" fill="none" stroke="#151518" stroke-width="1.25" opacity="0.62"/>
      <path d="M${cx + rX} ${cy - 44} C${cx + rX + 38} ${cy + 10} ${cx + rX + 34} ${cy + 84} ${cx + rX - 10} ${cy + rY}" fill="none" stroke="#151518" stroke-width="1.25" opacity="0.60"/>
      <path d="M${cx - 28} ${cy - 92} C${cx + 42} ${cy - 68} ${cx + 56} ${cy + 6} ${cx + 12} ${cy + 42}" fill="none" stroke="#151518" stroke-width="1.15" opacity="0.52"/>
    `;

    const boxes = tpl.boxes.map((b) => {
      const srcIdx = mod(postIndex + b.srcOffset, TOTAL);
      const safeSrcIdx = TOTAL > 1 && srcIdx === postIndex ? mod(postIndex + 1, TOTAL) : srcIdx;
      const srcPost = POSTS[safeSrcIdx];

      let cropZoom = 1.22;
      let cropX = srcPost.face.x;
      let cropY = srcPost.face.y;
      if (b.zoomMode === 'face') {
        cropZoom = 1.55;
      } else if (b.zoomMode === 'upper') {
        cropZoom = 1.32;
        cropY = clamp(srcPost.face.y + 6, 15, 82);
      } else {
        cropZoom = 1.08;
        cropX = 50;
        cropY = 50;
      }

      return {
        ...b,
        sourcePost: safeSrcIdx,
        cropPos: `${cropX}% ${cropY}%`,
        cropOrigin: `${cropX}% ${cropY}%`,
        cropZoom,
      };
    });

    const numTag = String(postIndex + 1).padStart(3, '0');
    return {
      theme,
      blushPatch: { left: `${blushLeft}%`, top: `${blushTop}%`, width: '24%', height: '21%' },
      inkContours,
      masthead: { top: '-1.2%', fromX: '0px', fromY: '-95px', delay: 0.08 },
      stamp: { text: `@${CLIENT_BRAND_NAME}.${numTag}___`, ...tpl.stampPos, delay: 0.30 },
      boxes,
      stars: tpl.stars,
      pixels: tpl.pixels,
      barcode: { ...tpl.barcode, serial: `${numTag}2026GDRIVE` },
      typo: { ...tpl.typo, title: theme.title, line1: theme.line1, line2: theme.line2 },
    };
  }

  function buildCollageForPost(postIndex) {
    const bp = getPostBlueprint(postIndex);
    const frag = document.createDocumentFragment();

    faceBlushPatch.style.left = bp.blushPatch.left;
    faceBlushPatch.style.top = bp.blushPatch.top;
    faceBlushPatch.style.width = bp.blushPatch.width;
    faceBlushPatch.style.height = bp.blushPatch.height;
    faceInkContours.setAttribute('viewBox', '0 0 400 533');
    faceInkContours.innerHTML = bp.inkContours || '';

    const applyMotionVars = (el, { fromX = '0px', fromY = '0px', fromRot = '0deg', restRot = '0deg', delay = 0.2, enterDur = 0.94, exitDur = 0.54 }) => {
      el.style.setProperty('--from-x', fromX);
      el.style.setProperty('--from-y', fromY);
      el.style.setProperty('--from-rot', fromRot);
      el.style.setProperty('--rest-rot', restRot);
      el.style.setProperty('--enter-delay', `${delay.toFixed(2)}s`);
      const exitDelay = Math.max(0, 0.22 - delay * 0.35);
      el.style.setProperty('--exit-delay', `${exitDelay.toFixed(2)}s`);
      el.style.setProperty('--enter-dur', `${enterDur.toFixed(2)}s`);
      el.style.setProperty('--exit-dur', `${exitDur.toFixed(2)}s`);
    };

    const masthead = document.createElement('div');
    masthead.className = 'collage-el collage-masthead';
    masthead.textContent = CLIENT_BRAND_NAME;
    masthead.style.top = bp.masthead.top;
    applyMotionVars(masthead, { fromX: bp.masthead.fromX, fromY: bp.masthead.fromY, delay: bp.masthead.delay, enterDur: 0.88, exitDur: 0.48 });
    frag.appendChild(masthead);

    bp.stars.forEach((st) => {
      const starEl = document.createElement('div');
      starEl.className = 'collage-el collage-star';
      starEl.style.left = st.left;
      starEl.style.top = st.top;
      starEl.style.width = st.size;
      starEl.style.height = st.size;
      starEl.style.zIndex = '12';
      starEl.innerHTML = STAR_SVGS[st.type] || STAR_SVGS.diamond4;
      applyMotionVars(starEl, { fromX: st.fromX, fromY: st.fromY, fromRot: st.fromRot, delay: st.delay, enterDur: 1.02, exitDur: 0.54 });
      frag.appendChild(starEl);
    });

    bp.boxes.forEach((box) => {
      const sourcePost = POSTS[mod(box.sourcePost, TOTAL)];
      const boxEl = document.createElement('div');
      boxEl.className = `collage-el collage-photo-box tone-${box.tone || 'rose'}`;
      boxEl.style.left = box.left;
      boxEl.style.top = box.top;
      boxEl.style.width = box.width;
      boxEl.style.height = box.height;
      boxEl.style.zIndex = String(box.z || 16);

      const img = document.createElement('img');
      img.decoding = 'async';
      img.alt = sourcePost.file;
      img.style.setProperty('--crop-pos', box.cropPos);
      img.style.setProperty('--crop-zoom', String(box.cropZoom));
      img.style.setProperty('--crop-origin', box.cropOrigin);
      loadImageWithFallback(img, [sourcePost.gridUrl, sourcePost.fallbackGrid, sourcePost.fallbackDirect]);
      boxEl.appendChild(img);

      applyMotionVars(boxEl, { fromX: box.fromX, fromY: box.fromY, fromRot: box.fromRot || '0deg', delay: box.delay, enterDur: 1.0, exitDur: 0.56 });
      frag.appendChild(boxEl);
    });

    if (bp.stamp) {
      const stampEl = document.createElement('div');
      stampEl.className = 'collage-el collage-stamp-tag';
      stampEl.textContent = bp.stamp.text;
      stampEl.style.left = bp.stamp.left;
      stampEl.style.top = bp.stamp.top;
      stampEl.style.zIndex = '24';
      applyMotionVars(stampEl, { fromX: bp.stamp.fromX, fromY: bp.stamp.fromY, delay: bp.stamp.delay, enterDur: 0.84, exitDur: 0.46 });
      frag.appendChild(stampEl);
    }

    bp.pixels.forEach((px) => {
      const pxEl = document.createElement('div');
      pxEl.className = 'collage-el collage-pixels';
      pxEl.style.left = px.left;
      pxEl.style.top = px.top;
      pxEl.style.zIndex = '22';
      pxEl.innerHTML = '<span class="px-dark"></span><span class="px-rose"></span>';
      applyMotionVars(pxEl, { fromX: px.fromX, fromY: px.fromY, fromRot: '18deg', delay: px.delay, enterDur: 0.92, exitDur: 0.5 });
      frag.appendChild(pxEl);
    });

    if (bp.barcode) {
      const bcEl = document.createElement('div');
      bcEl.className = 'collage-el collage-barcode';
      bcEl.style.left = bp.barcode.left;
      bcEl.style.top = bp.barcode.top;
      bcEl.style.height = bp.barcode.height;
      bcEl.style.zIndex = '21';
      bcEl.innerHTML = `<span class="barcode-bars"></span><span class="barcode-serial">${bp.barcode.serial}</span>`;
      applyMotionVars(bcEl, { fromX: bp.barcode.fromX, fromY: bp.barcode.fromY, delay: bp.barcode.delay, enterDur: 0.96, exitDur: 0.5 });
      frag.appendChild(bcEl);
    }

    if (bp.typo) {
      const typoEl = document.createElement('div');
      typoEl.className = `collage-el collage-typography ${bp.typo.align === 'right' ? 'align-right' : ''}`;
      typoEl.style.left = bp.typo.left;
      typoEl.style.top = bp.typo.top;
      typoEl.style.zIndex = '25';
      typoEl.innerHTML = `
        <div class="collage-typo-title">${bp.typo.title}</div>
        <div class="collage-typo-sub">${bp.typo.line1}<br/>${bp.typo.line2}</div>
      `;
      applyMotionVars(typoEl, { fromX: bp.typo.fromX, fromY: bp.typo.fromY, delay: bp.typo.delay, enterDur: 0.98, exitDur: 0.52 });
      frag.appendChild(typoEl);
    }

    posterCollageLayer.innerHTML = '';
    posterCollageLayer.appendChild(frag);
    return bp;
  }

  /* =========================================================================
     8. Dual-Mode Photo Modal (Crisp HD Original + Editorial Collage Poster)
     ========================================================================= */
  function clearModalTimers() {
    while (state.modalTimers.length) clearTimeout(state.modalTimers.pop());
  }

  function triggerFaceGlitch(switchToHalftone) {
    posterFaceStage.classList.remove('is-glitching');
    void posterFaceStage.offsetWidth;
    posterFaceStage.classList.add('is-glitching');

    state.modalTimers.push(
      setTimeout(() => {
        posterFaceStage.classList.toggle('is-halftone', switchToHalftone);
      }, 115)
    );
    state.modalTimers.push(
      setTimeout(() => {
        posterFaceStage.classList.remove('is-glitching');
      }, 315)
    );
  }

  function updateModalHeader(postIndex) {
    const post = POSTS[postIndex];
    if (!post) return;
    editorialBadge.textContent = `${formatCounter(postIndex)} · ${post.file}`;
    modalDownloadBtn.href = post.downloadUrl;
    modalDriveBtn.href = post.driveViewUrl;
  }

  function populateHdStage(postIndex) {
    const post = POSTS[postIndex];
    if (!post) return;
    const token = ++state.modalLoadToken;
    hdPhotoFrame.classList.remove('is-hd-ready');
    hdFullImg.alt = post.file;

    loadImageWithFallback(hdPreviewImg, [post.image, post.fallbackThumb]);
    loadImageWithFallback(
      hdFullImg,
      [post.hdUrl, post.fallbackHd, post.image, post.fallbackDirect],
      () => {
        if (state.modalLoadToken !== token) return;
        hdPhotoFrame.classList.add('is-hd-ready');
      },
      () => {
        if (state.modalLoadToken !== token) return;
        hdPhotoFrame.classList.add('is-hd-ready');
      }
    );
  }

  function populateEditorialStage(postIndex, animateEntrance) {
    const post = POSTS[postIndex];
    if (!post) return;
    buildCollageForPost(postIndex);

    loadImageWithFallback(faceOriginalImg, [post.image, post.fallbackThumb, post.fallbackDirect]);
    glitchLayerR.style.backgroundImage = `url("${post.image}")`;
    glitchLayerC.style.backgroundImage = `url("${post.image}")`;

    posterFaceStage.classList.remove('is-halftone', 'is-glitching');
    editorialPoster.classList.remove('is-collage-in', 'is-collage-out');

    renderHalftoneToCanvas(postIndex);

    if (animateEntrance) {
      state.modalTimers.push(setTimeout(() => triggerFaceGlitch(true), 180));
      state.modalTimers.push(setTimeout(() => editorialPoster.classList.add('is-collage-in'), 260));
    } else {
      posterFaceStage.classList.add('is-halftone');
      editorialPoster.classList.add('is-collage-in');
    }
  }

  function setModalView(viewMode, animate = true) {
    const targetMode = viewMode === 'editorial' ? 'editorial' : 'hd';
    clearModalTimers();
    state.modalView = targetMode;
    editorialModal.dataset.modalView = targetMode;

    const isHd = targetMode === 'hd';
    modalModeHdBtn.classList.toggle('is-active', isHd);
    modalModeHdBtn.setAttribute('aria-selected', String(isHd));
    modalModeEditorialBtn.classList.toggle('is-active', !isHd);
    modalModeEditorialBtn.setAttribute('aria-selected', String(!isHd));

    if (isHd) {
      populateHdStage(state.modalPostIndex);
    } else {
      populateEditorialStage(state.modalPostIndex, animate);
    }
  }

  function openPhotoModal(postIndex, sourceMediaEl, initialView = 'hd') {
    if (state.modalOpen || state.modalClosing || TOTAL === 0) return;
    clearModalTimers();

    state.modalOpen = true;
    state.modalClosing = false;
    state.modalPostIndex = mod(postIndex, TOTAL);
    state.modalSourceRect = sourceMediaEl ? sourceMediaEl.getBoundingClientRect() : null;

    updateModalHeader(state.modalPostIndex);

    editorialModal.setAttribute('aria-hidden', 'false');
    editorialModal.classList.remove('is-closing');
    editorialModal.classList.add('is-visible');
    appShell.classList.add('is-modal-open');

    setModalView(initialView, true);

    const activeBox = state.modalView === 'editorial' ? editorialPoster : hdPhotoFrame;
    activeBox.style.transition = 'none';
    activeBox.style.transform = 'scale(0.9)';
    activeBox.style.opacity = '0.2';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        editorialModal.classList.add('is-active');
        activeBox.style.transition = 'transform 0.44s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.32s ease';
        activeBox.style.transform = 'translate3d(0, 0, 0) scale(1)';
        activeBox.style.opacity = '1';
      });
    });
  }

  function stepModalPost(delta) {
    if (!state.modalOpen || state.modalClosing || TOTAL <= 1) return;
    clearModalTimers();
    state.modalPostIndex = mod(state.modalPostIndex + delta, TOTAL);

    // Keep the carousel aligned behind the modal
    jumpCarouselImmediate(state.modalPostIndex);
    updateModalHeader(state.modalPostIndex);

    if (state.modalView === 'hd') {
      populateHdStage(state.modalPostIndex);
    } else {
      populateEditorialStage(state.modalPostIndex, true);
    }
  }

  function closeEditorialModal() {
    if (!state.modalOpen || state.modalClosing) return;
    clearModalTimers();
    state.modalClosing = true;

    const isEditorial = state.modalView === 'editorial';
    if (isEditorial) {
      editorialPoster.classList.remove('is-collage-in');
      editorialPoster.classList.add('is-collage-out');
      state.modalTimers.push(setTimeout(() => triggerFaceGlitch(false), 120));
    }

    const fadeDelay = isEditorial ? 320 : 0;
    const cleanupDelay = isEditorial ? 640 : 280;

    state.modalTimers.push(
      setTimeout(() => {
        editorialModal.classList.add('is-closing');
        appShell.classList.remove('is-modal-open');

        const activeBox = isEditorial ? editorialPoster : hdPhotoFrame;
        activeBox.style.transition = 'transform 0.28s ease, opacity 0.24s ease';
        activeBox.style.transform = 'scale(0.92)';
        activeBox.style.opacity = '0';
      }, fadeDelay)
    );

    state.modalTimers.push(
      setTimeout(() => {
        editorialModal.classList.remove('is-visible', 'is-active', 'is-closing');
        editorialModal.setAttribute('aria-hidden', 'true');
        editorialPoster.classList.remove('is-collage-in', 'is-collage-out');
        posterFaceStage.classList.remove('is-halftone', 'is-glitching');

        [editorialPoster, hdPhotoFrame].forEach((el) => {
          el.style.transition = '';
          el.style.transform = '';
          el.style.opacity = '';
        });

        state.modalOpen = false;
        state.modalClosing = false;
      }, cleanupDelay)
    );
  }

  /* =========================================================================
     9. Responsive Exact 3:4 Photo Box Sizing
     ========================================================================= */
  const CARD_CHROME_H = 64;

  function updateResponsiveMetrics() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw < 768;

    const availStageH = vh - (isMobile ? 185 : 178);
    const maxByHeight = (availStageH - 96) / 1.98;

    let rawCardW;
    if (isMobile) {
      rawCardW = clamp(Math.min(vw * 0.56, maxByHeight), 168, 224);
    } else {
      rawCardW = clamp(Math.min(vw * 0.16, maxByHeight), 174, 232);
    }

    const cardW = toEven(rawCardW);
    const mediaH = toEven((cardW * 4) / 3);
    const cardH = mediaH + CARD_CHROME_H;
    const bezel = isMobile ? 5 : 6;
    const topZone = toEven(clamp(cardW * 0.325, 64, 76));
    const botZone = toEven(clamp(cardW * 0.335, 66, 78));
    const phoneRadius = Math.round(cardW * 0.165);
    const screenRadius = Math.max(22, phoneRadius - bezel + 1);
    const cardYOffset = (topZone - botZone) / 2;

    state.metrics = {
      isMobile,
      cardW,
      cardH,
      bezel,
      topZone,
      botZone,
      wingAngleDeg: isMobile ? 20 : 25,
      perspectivePx: isMobile ? Math.round(cardW * 3.95) : Math.round(cardW * 4.45),
      dragPixelsPerCard: isMobile ? cardW * 1.05 : cardW * 1.18,
    };

    rootStyle.setProperty('--card-w', `${cardW}px`);
    rootStyle.setProperty('--card-h', `${cardH}px`);
    rootStyle.setProperty('--bezel', `${bezel}px`);
    rootStyle.setProperty('--top-zone', `${topZone}px`);
    rootStyle.setProperty('--bot-zone', `${botZone}px`);
    rootStyle.setProperty('--phone-radius', `${phoneRadius}px`);
    rootStyle.setProperty('--screen-radius', `${screenRadius}px`);
    rootStyle.setProperty('--stage-perspective', `${state.metrics.perspectivePx}px`);
    rootStyle.setProperty('--card-y-offset', `${cardYOffset}px`);

    if (gestureHintEl) {
      gestureHintEl.textContent = isMobile
        ? 'Usap kiri / kanan · Ketuk foto untuk HD · Ketuk Editorial untuk poster'
        : 'Geser kiri / kanan · Scroll · Klik foto untuk HD · Klik Editorial untuk poster';
    }

    rebuildPoseLUT();
    scheduleRender();
  }

  /* =========================================================================
     10. Virtualized 11-Slot Card Pool (Zero HTTP 429 & 120fps on 607+ Photos!)
     ========================================================================= */
  let cardPool = [];
  const activeSlotByPost = new Map();
  let freeSlots = [];
  const dotNodes = [];
  let storyChapterIndices = [0, 0, 0, 0, 0];

  function createCardSlot() {
    const card = document.createElement('article');
    card.className = 'ig-card';
    card.style.visibility = 'hidden';
    card.style.opacity = '0';
    card.style.pointerEvents = 'none';

    card.innerHTML = `
      <div class="card-header">
        <div class="card-author">
          <span class="card-avatar"></span>
          <div class="card-meta">
            <span class="card-username"></span>
            <span class="card-location"></span>
          </div>
        </div>
        <div class="card-dots-menu" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
      </div>

      <div class="card-media" role="button" tabindex="0">
        <img class="post-photo" decoding="async" draggable="false" referrerpolicy="no-referrer" alt="" />
        <span class="card-tag"></span>
        <button type="button" class="card-editorial-cue" title="Buka efek poster editorial halftone">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
          Editorial
        </button>
        <span class="heart-burst" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </span>
      </div>

      <div class="card-actions">
        <div class="actions-left">
          <button type="button" class="action-btn like-btn" aria-label="Suka" aria-pressed="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20.5s-7.5-4.8-9.2-9.2C1.6 8.2 3.7 5 6.9 5c1.9 0 3.5 1 4.4 2.4h1.4C13.6 6 15.2 5 17.1 5c3.2 0 5.3 3.2 4.1 6.3-1.7 4.4-9.2 9.2-9.2 9.2Z"/>
            </svg>
          </button>
          <button type="button" class="action-btn comment-btn" aria-label="Komentar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"/>
            </svg>
          </button>
          <button type="button" class="action-btn share-btn" aria-label="Buka di Google Drive" title="Buka di Google Drive">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7Z"/>
            </svg>
          </button>
        </div>

        <div class="card-mini-dots" aria-hidden="true">
          <span></span><span></span><span></span><span></span>
        </div>

        <div class="actions-right">
          <button type="button" class="action-btn bookmark-btn" aria-label="Simpan" aria-pressed="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="m19 21-7-4.8L5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16Z"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    const slot = {
      el: card,
      assignedIndex: -1,
      avatarEl: card.querySelector('.card-avatar'),
      usernameEl: card.querySelector('.card-username'),
      locationEl: card.querySelector('.card-location'),
      mediaEl: card.querySelector('.card-media'),
      imgEl: card.querySelector('.post-photo'),
      tagEl: card.querySelector('.card-tag'),
      editorialCueBtn: card.querySelector('.card-editorial-cue'),
      burstEl: card.querySelector('.heart-burst'),
      likeBtn: card.querySelector('.like-btn'),
      shareBtn: card.querySelector('.share-btn'),
      bookmarkBtn: card.querySelector('.bookmark-btn'),
      miniDots: Array.from(card.querySelectorAll('.card-mini-dots span')),
      cache: { isCenter: null, zIndex: -1, pe: 'none', opacity: 0, visible: false },
    };

    slot.likeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const post = POSTS[slot.assignedIndex];
      if (!post) return;
      post.liked = !post.liked;
      slot.likeBtn.classList.toggle('is-liked', post.liked);
      slot.likeBtn.setAttribute('aria-pressed', String(post.liked));
      if (post.liked) {
        slot.burstEl.classList.remove('is-popping');
        void slot.burstEl.offsetWidth;
        slot.burstEl.classList.add('is-popping');
      }
    });

    slot.bookmarkBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const post = POSTS[slot.assignedIndex];
      if (!post) return;
      post.saved = !post.saved;
      slot.bookmarkBtn.classList.toggle('is-saved', post.saved);
      slot.bookmarkBtn.setAttribute('aria-pressed', String(post.saved));
    });

    slot.shareBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const post = POSTS[slot.assignedIndex];
      if (post) window.open(post.driveViewUrl, '_blank', 'noopener,noreferrer');
    });

    slot.editorialCueBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (dragMovedSignificantly || slot.assignedIndex < 0) return;
      openPhotoModal(slot.assignedIndex, slot.mediaEl, 'editorial');
    });

    const handleCardActivate = () => {
      if (dragMovedSignificantly || slot.assignedIndex < 0) return;
      const offset = getWrappedOffset(slot.assignedIndex, state.position);
      if (Math.abs(offset) < 0.35) {
        openPhotoModal(slot.assignedIndex, slot.mediaEl, 'hd');
      } else {
        goToOffset(Math.round(offset));
      }
    };

    slot.mediaEl.addEventListener('click', (e) => {
      e.stopPropagation();
      handleCardActivate();
    });

    slot.mediaEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleCardActivate();
      }
    });

    card.addEventListener('click', (e) => {
      if (e.target.closest('.action-btn') || e.target.closest('.card-media')) return;
      if (dragMovedSignificantly || slot.assignedIndex < 0) return;
      const offset = getWrappedOffset(slot.assignedIndex, state.position);
      if (Math.abs(offset) >= 0.35) goToOffset(Math.round(offset));
    });

    return slot;
  }

  function hydrateCardSlot(slot, postIndex) {
    const post = POSTS[postIndex];
    if (!post) return;
    slot.assignedIndex = postIndex;
    slot.el.dataset.index = String(postIndex);
    slot.el.setAttribute('aria-label', `Foto ${postIndex + 1}: ${post.file}`);

    slot.usernameEl.textContent = post.author;
    slot.locationEl.textContent = post.file;
    slot.tagEl.textContent = post.tag;
    slot.mediaEl.setAttribute('aria-label', `Buka foto HD ${post.file}`);

    slot.likeBtn.classList.toggle('is-liked', post.liked);
    slot.likeBtn.setAttribute('aria-pressed', String(post.liked));
    slot.bookmarkBtn.classList.toggle('is-saved', post.saved);
    slot.bookmarkBtn.setAttribute('aria-pressed', String(post.saved));
    slot.burstEl.classList.remove('is-popping');

    const activeMini = postIndex % 4;
    for (let m = 0; m < slot.miniDots.length; m++) {
      slot.miniDots[m].classList.toggle('is-on', m === activeMini);
    }

    // Reuse the same URL as imgEl so browser deduplicates into 1 HTTP request per visible card
    slot.avatarEl.style.backgroundImage = `url("${post.image}")`;
    slot.mediaEl.classList.remove('is-loaded');
    slot.imgEl.alt = post.file;

    loadImageWithFallback(
      slot.imgEl,
      [post.image, post.fallbackThumb, post.fallbackDirect],
      () => slot.mediaEl.classList.add('is-loaded'),
      () => slot.mediaEl.classList.add('is-loaded')
    );
  }

  function hydrateStoryAvatars() {
    const avatars = storiesBar.querySelectorAll('.story-avatar');
    if (TOTAL === 0) return;
    storyChapterIndices = [
      0,
      Math.floor(TOTAL * 0.25),
      Math.floor(TOTAL * 0.5),
      Math.floor(TOTAL * 0.75),
      Math.max(0, TOTAL - 1),
    ];
    avatars.forEach((el, i) => {
      const p = POSTS[storyChapterIndices[i] % TOTAL];
      if (!p) return;
      el.style.backgroundImage = `url("${p.gridUrl}")`;
    });
  }

  function buildUI() {
    trackEl.innerHTML = '';
    dockDotsEl.innerHTML = '';
    cardPool = [];
    activeSlotByPost.clear();
    freeSlots = [];
    dotNodes.length = 0;

    if (folderTitleLabel) folderTitleLabel.textContent = FOLDER_TITLE;
    if (driveFolderLink) driveFolderLink.href = FOLDER_URL;
    if (gridCountLabel) gridCountLabel.textContent = `${TOTAL} Foto`;

    hydrateStoryAvatars();

    const poolSize = Math.min(11, Math.max(1, TOTAL));
    for (let i = 0; i < poolSize; i++) {
      const slot = createCardSlot();
      trackEl.appendChild(slot.el);
      cardPool.push(slot);
      freeSlots.push(slot);
    }

    if (TOTAL <= 18) {
      dockDotsEl.classList.add('is-visible');
      dockScrubberWrap.classList.add('is-hidden');
      POSTS.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dock-dot';
        dot.setAttribute('aria-label', `Ke foto ${index + 1}`);
        dot.addEventListener('click', () => jumpCarouselSmooth(index));
        dockDotsEl.appendChild(dot);
        dotNodes.push(dot);
      });
    } else {
      dockDotsEl.classList.remove('is-visible');
      dockScrubberWrap.classList.remove('is-hidden');
      dockScrubber.min = '0';
      dockScrubber.max = String(Math.max(0, TOTAL - 1));
      dockScrubber.value = '0';
    }
  }

  /* =========================================================================
     11. Chunked Lazy Grid View (Browse & Search All 607 Photos Smoothly)
     ========================================================================= */
  const GRID_BATCH_SIZE = 36;
  let gridInitialized = false;
  let gridFilteredIndices = [];
  let gridRenderedCount = 0;
  let gridObserver = null;

  function renderNextGridBatch() {
    if (gridRenderedCount >= gridFilteredIndices.length) return;
    const end = Math.min(gridRenderedCount + GRID_BATCH_SIZE, gridFilteredIndices.length);
    const frag = document.createDocumentFragment();
    const activeIdx = mod(Math.round(state.position), TOTAL);
    const padLen = Math.max(2, String(TOTAL).length);

    for (let k = gridRenderedCount; k < end; k++) {
      const postIdx = gridFilteredIndices[k];
      const post = POSTS[postIdx];
      const card = document.createElement('div');
      card.className = `grid-card${postIdx === activeIdx ? ' is-current' : ''}`;
      card.dataset.postIndex = String(postIdx);

      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'grid-card-thumb';
      thumbWrap.setAttribute('role', 'button');
      thumbWrap.setAttribute('tabindex', '0');
      thumbWrap.setAttribute('aria-label', `Lihat foto HD ${post.file}`);

      const img = document.createElement('img');
      img.decoding = 'async';
      img.loading = 'lazy';
      img.alt = post.file;
      loadImageWithFallback(
        img,
        [post.gridUrl, post.fallbackGrid, post.fallbackDirect],
        () => thumbWrap.classList.add('is-loaded'),
        () => thumbWrap.classList.add('is-loaded')
      );

      const idxBadge = document.createElement('span');
      idxBadge.className = 'grid-card-index';
      idxBadge.textContent = `#${String(postIdx + 1).padStart(padLen, '0')}`;

      thumbWrap.appendChild(img);
      thumbWrap.appendChild(idxBadge);

      const openFromGrid = () => openPhotoModal(postIdx, thumbWrap, 'hd');
      thumbWrap.addEventListener('click', openFromGrid);
      thumbWrap.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFromGrid();
        }
      });

      const footer = document.createElement('div');
      footer.className = 'grid-card-footer';

      const nameEl = document.createElement('span');
      nameEl.className = 'grid-card-name';
      nameEl.textContent = post.file;

      const btn3d = document.createElement('button');
      btn3d.type = 'button';
      btn3d.className = 'grid-card-3d-btn';
      btn3d.textContent = '3D';
      btn3d.title = `Tampilkan ${post.file} di 3D Wing`;
      btn3d.addEventListener('click', (e) => {
        e.stopPropagation();
        jumpCarouselImmediate(postIdx);
        setViewMode('perspective');
      });

      footer.appendChild(nameEl);
      footer.appendChild(btn3d);

      card.appendChild(thumbWrap);
      card.appendChild(footer);
      frag.appendChild(card);
    }

    gridContainer.appendChild(frag);
    gridRenderedCount = end;
  }

  function applyGridFilter(query) {
    const q = String(query || '').trim().toLowerCase();
    gridSearchClear.hidden = q.length === 0;

    if (!q) {
      gridFilteredIndices = POSTS.map((_, i) => i);
    } else {
      const cleanNum = q.replace(/^#/, '');
      gridFilteredIndices = [];
      for (let i = 0; i < TOTAL; i++) {
        const p = POSTS[i];
        const numStr = String(i + 1);
        if (
          p.file.toLowerCase().includes(q) ||
          numStr === cleanNum ||
          numStr.padStart(3, '0').includes(cleanNum) ||
          p.date.toLowerCase().includes(q)
        ) {
          gridFilteredIndices.push(i);
        }
      }
    }

    gridContainer.innerHTML = '';
    gridRenderedCount = 0;
    gridScrollArea.scrollTop = 0;

    gridCountLabel.textContent =
      q.length > 0 ? `${gridFilteredIndices.length} / ${TOTAL} Foto` : `${TOTAL} Foto`;
    gridEmptyState.hidden = gridFilteredIndices.length > 0;

    renderNextGridBatch();
  }

  function ensureGridInitialized() {
    if (gridInitialized) return;
    gridInitialized = true;

    if ('IntersectionObserver' in window) {
      gridObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            renderNextGridBatch();
          }
        },
        { root: gridScrollArea, rootMargin: '360px 0px' }
      );
      gridObserver.observe(gridSentinel);
    } else {
      gridScrollArea.addEventListener('scroll', () => {
        if (gridScrollArea.scrollTop + gridScrollArea.clientHeight >= gridScrollArea.scrollHeight - 400) {
          renderNextGridBatch();
        }
      });
    }

    applyGridFilter(gridSearchInput.value);
  }

  /* =========================================================================
     12. Entrance, Navigation, Mode Switch & Dynamic Studio Mood Aura Sync
     ========================================================================= */
  function startEntranceAnimation() {
    if (state.modalOpen) closeEditorialModal();
    if (state.mode === 'grid') setViewMode(state.lastCarouselMode || 'perspective');

    state.isEntering = true;
    state.entranceStartTime = performance.now();
    state.velocity = 0;
    state.targetPosition = Math.round(state.targetPosition);
    state.position = state.targetPosition;

    appShell.classList.remove('is-entered');
    appShell.classList.add('is-entering');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        appShell.classList.remove('is-entering');
        appShell.classList.add('is-entered');
      });
    });

    scheduleRender();
  }

  function endEntranceEarly() {
    if (!state.isEntering) return;
    state.isEntering = false;
    appShell.classList.remove('is-entering');
    appShell.classList.add('is-entered');
  }

  function goToOffset(delta) {
    if (state.modalOpen || state.mode === 'grid') return;
    endEntranceEarly();
    state.targetPosition = Math.round(state.targetPosition) + delta;
    scheduleRender();
  }

  function jumpCarouselSmooth(targetIndex) {
    if (TOTAL === 0) return;
    endEntranceEarly();
    const diff = getWrappedOffset(targetIndex, state.targetPosition);
    if (Math.abs(diff) > 10) {
      jumpCarouselImmediate(targetIndex);
    } else {
      state.targetPosition = Math.round(state.targetPosition + diff);
      scheduleRender();
    }
  }

  function jumpCarouselImmediate(targetIndex) {
    if (TOTAL === 0) return;
    endEntranceEarly();
    const safeIdx = mod(targetIndex, TOTAL);
    state.position = safeIdx;
    state.targetPosition = safeIdx;
    state.velocity = 0;
    scheduleRender();
  }

  function setViewMode(mode) {
    state.mode = mode;
    if (mode !== 'grid') {
      state.lastCarouselMode = mode;
      state.targetPerspectiveBlend = mode === 'perspective' ? 1 : 0;
    }

    appShell.dataset.mode = mode;

    const is3D = mode === 'perspective';
    const isFlat = mode === 'flat';
    const isGrid = mode === 'grid';

    modePerspectiveBtn.classList.toggle('is-active', is3D);
    modePerspectiveBtn.setAttribute('aria-selected', String(is3D));
    modeFlatBtn.classList.toggle('is-active', isFlat);
    modeFlatBtn.setAttribute('aria-selected', String(isFlat));
    modeGridBtn.classList.toggle('is-active', isGrid);
    modeGridBtn.setAttribute('aria-selected', String(isGrid));

    gridViewPanel.setAttribute('aria-hidden', String(!isGrid));

    if (isGrid) {
      ensureGridInitialized();
      const activeIdx = mod(Math.round(state.position), TOTAL);
      gridContainer.querySelectorAll('.grid-card.is-current').forEach((el) => el.classList.remove('is-current'));
      const currentEl = gridContainer.querySelector(`.grid-card[data-post-index="${activeIdx}"]`);
      if (currentEl) currentEl.classList.add('is-current');
    } else {
      scheduleRender();
    }
  }

  function syncActiveMetadata(activeIndex) {
    if (activeIndex === state.lastActiveIndex || TOTAL === 0) return;
    state.lastActiveIndex = activeIndex;

    const post = POSTS[activeIndex];
    slideCounterEl.textContent = formatCounter(activeIndex);

    activeCaptionAuthorEl.textContent = post.author;
    activeCaptionTextEl.textContent = post.caption;

    rootStyle.setProperty('--mood-glow', post.mood1);
    rootStyle.setProperty('--mood-glow-2', post.mood2);

    if (TOTAL <= 18) {
      for (let i = 0; i < dotNodes.length; i++) {
        dotNodes[i].classList.toggle('is-active', i === activeIndex);
      }
    } else {
      dockScrubber.value = String(activeIndex);
      dockFileLabel.textContent = post.file;
    }
  }

  /* =========================================================================
     13. Input Handlers (Drag, Wheel, Keyboard, Scrubber, Grid Search, Modal)
     ========================================================================= */
  let dragMovedSignificantly = false;
  let activePointerId = null;

  stageEl.addEventListener('pointerdown', (e) => {
    if (state.modalOpen || state.mode === 'grid') return;
    if (e.target.closest('button')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    endEntranceEarly();
    activePointerId = e.pointerId;
    state.isDragging = true;
    dragMovedSignificantly = false;
    state.dragLockedAxis = null;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.dragStartPos = state.position;
    state.velocity = 0;
    state.dragSamples = [{ pos: state.position, time: performance.now() }];

    stageEl.classList.add('is-dragging');
    scheduleRender();
  });

  stageEl.addEventListener('pointermove', (e) => {
    if (!state.isDragging || e.pointerId !== activePointerId) return;

    const dx = e.clientX - state.dragStartX;
    const dy = e.clientY - state.dragStartY;

    if (!state.dragLockedAxis && (Math.abs(dx) > 5 || Math.abs(dy) > 5)) {
      state.dragLockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }
    if (state.dragLockedAxis === 'y') return;

    if (Math.abs(dx) > 7 && !dragMovedSignificantly) {
      dragMovedSignificantly = true;
      try {
        stageEl.setPointerCapture(e.pointerId);
      } catch (_) {}
    }

    const deltaCards = -dx / state.metrics.dragPixelsPerCard;
    state.position = state.dragStartPos + deltaCards;
    state.targetPosition = state.position;

    const now = performance.now();
    state.dragSamples.push({ pos: state.position, time: now });
    while (state.dragSamples.length > 2 && now - state.dragSamples[0].time > 90) {
      state.dragSamples.shift();
    }
    scheduleRender();
  });

  function finishPointerDrag(e) {
    if (!state.isDragging || (e && e.pointerId !== activePointerId)) return;
    state.isDragging = false;
    activePointerId = null;
    stageEl.classList.remove('is-dragging');

    let releaseVel = 0;
    if (state.dragSamples.length >= 2) {
      const first = state.dragSamples[0];
      const last = state.dragSamples[state.dragSamples.length - 1];
      const dt = Math.max(8, last.time - first.time);
      releaseVel = ((last.pos - first.pos) / dt) * 16.67;
    }

    const momentumProjection = clamp(releaseVel * 7.2, -3.2, 3.2);
    state.targetPosition = Math.round(state.position + momentumProjection);
    state.velocity = clamp(releaseVel * 0.72, -0.5, 0.5);
    scheduleRender();

    setTimeout(() => {
      dragMovedSignificantly = false;
    }, 35);
  }

  stageEl.addEventListener('pointerup', finishPointerDrag);
  stageEl.addEventListener('pointercancel', finishPointerDrag);

  let wheelSnapTimer = null;
  stageEl.addEventListener(
    'wheel',
    (e) => {
      if (state.modalOpen || state.mode === 'grid') return;
      e.preventDefault();
      endEntranceEarly();

      const deltaPx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const sensitivity = state.metrics.dragPixelsPerCard * 1.45;
      state.targetPosition += deltaPx / sensitivity;
      scheduleRender();

      clearTimeout(wheelSnapTimer);
      wheelSnapTimer = setTimeout(() => {
        state.targetPosition = Math.round(state.targetPosition);
        scheduleRender();
      }, 130);
    },
    { passive: false }
  );

  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
      if (e.key === 'Escape') {
        e.target.blur();
      }
      return;
    }

    if (state.modalOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeEditorialModal();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepModalPost(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepModalPost(-1);
      }
      return;
    }

    if (state.mode === 'grid') {
      if (e.key === 'Escape') {
        e.preventDefault();
        setViewMode(state.lastCarouselMode || 'perspective');
      }
      return;
    }

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToOffset(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToOffset(-1);
    } else if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) {
      startEntranceAnimation();
    } else if (e.key.toLowerCase() === 'g' && !e.metaKey && !e.ctrlKey) {
      setViewMode('grid');
    }
  });

  dockScrubber.addEventListener('input', () => {
    if (state.mode === 'grid') setViewMode(state.lastCarouselMode || 'perspective');
    jumpCarouselImmediate(Number(dockScrubber.value));
  });

  let searchDebounce = null;
  gridSearchInput.addEventListener('input', () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(() => applyGridFilter(gridSearchInput.value), 90);
  });

  gridSearchClear.addEventListener('click', () => {
    gridSearchInput.value = '';
    applyGridFilter('');
    gridSearchInput.focus();
  });

  gridBackBtn.addEventListener('click', () => setViewMode(state.lastCarouselMode || 'perspective'));
  openGridBtn.addEventListener('click', () => {
    setViewMode(state.mode === 'grid' ? state.lastCarouselMode || 'perspective' : 'grid');
  });

  editorialCloseBtn.addEventListener('click', closeEditorialModal);
  editorialBackdrop.addEventListener('click', closeEditorialModal);
  modalModeHdBtn.addEventListener('click', () => setModalView('hd', true));
  modalModeEditorialBtn.addEventListener('click', () => setModalView('editorial', true));
  modalPrevBtn.addEventListener('click', () => stepModalPost(-1));
  modalNextBtn.addEventListener('click', () => stepModalPost(1));

  let modalTouchStartX = 0;
  let modalTouchStartY = 0;
  editorialModal.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) {
        modalTouchStartX = e.touches[0].clientX;
        modalTouchStartY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );
  editorialModal.addEventListener(
    'touchend',
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - modalTouchStartX;
      const dy = e.changedTouches[0].clientY - modalTouchStartY;
      if (Math.abs(dy) > Math.abs(dx) && dy > 90) {
        closeEditorialModal();
      } else if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy)) {
        stepModalPost(dx < 0 ? 1 : -1);
      }
    },
    { passive: true }
  );

  prevBtn.addEventListener('click', () => goToOffset(-1));
  nextBtn.addEventListener('click', () => goToOffset(1));
  mobilePrevBtn.addEventListener('click', () => goToOffset(-1));
  mobileNextBtn.addEventListener('click', () => goToOffset(1));
  replayBtn.addEventListener('click', () => startEntranceAnimation());
  modePerspectiveBtn.addEventListener('click', () => setViewMode('perspective'));
  modeFlatBtn.addEventListener('click', () => setViewMode('flat'));
  modeGridBtn.addEventListener('click', () => setViewMode('grid'));

  storiesBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.story-item');
    if (!btn) return;
    btn.classList.toggle('is-viewed');
    const idx = Number(btn.dataset.story);
    if (!Number.isNaN(idx) && storyChapterIndices[idx] !== undefined) {
      jumpCarouselImmediate(storyChapterIndices[idx]);
    }
  });

  /* =========================================================================
     14. On-Demand 120fps Render Loop with Collision-Free Virtual Card Pool
     ========================================================================= */
  function scheduleRender() {
    if (state.rafId !== null) return;
    state.lastFrameTime = performance.now();
    state.rafId = requestAnimationFrame(renderFrame);
  }

  function renderFrame(now) {
    state.rafId = null;
    if (TOTAL === 0) return;

    const dtMs = Math.min(32, Math.max(4, now - state.lastFrameTime));
    state.lastFrameTime = now;
    const dtScale = dtMs / 16.6667;

    let needsMoreFrames = false;

    if (state.isDragging) {
      needsMoreFrames = true;
    } else {
      const displacement = state.targetPosition - state.position;
      if (Math.abs(displacement) > 0.0005 || Math.abs(state.velocity) > 0.0005) {
        const stiffness = 0.095;
        const damping = 0.78;
        state.velocity += displacement * stiffness * dtScale;
        state.velocity *= Math.pow(damping, dtScale);
        state.position += state.velocity * dtScale;
        needsMoreFrames = true;
      } else {
        state.position = state.targetPosition;
        state.velocity = 0;
      }
    }

    const blendDiff = state.targetPerspectiveBlend - state.perspectiveBlend;
    if (Math.abs(blendDiff) > 0.0008) {
      state.perspectiveBlend += blendDiff * (1 - Math.pow(0.84, dtScale));
      needsMoreFrames = true;
    } else {
      state.perspectiveBlend = state.targetPerspectiveBlend;
    }

    const elapsedEntrance = now - state.entranceStartTime;
    const maxEntranceEnd = state.entranceDuration + 240;
    if (state.isEntering) {
      if (elapsedEntrance >= maxEntranceEnd) {
        state.isEntering = false;
      } else {
        needsMoreFrames = true;
      }
    }

    const nearestIdx = mod(Math.round(state.position), TOTAL);
    syncActiveMetadata(nearestIdx);

    // 1. Determine the tiny active window around nearestIdx (max 9 cards!)
    const winRadius = Math.min(4, Math.floor((TOTAL - 1) / 2));
    const neededSet = new Set();
    for (let k = -winRadius; k <= winRadius; k++) {
      neededSet.add(mod(nearestIdx + k, TOTAL));
    }
    if (TOTAL === 2) {
      neededSet.add(0);
      neededSet.add(1);
    }

    // 2. Recycle slots that left the active window
    for (const [postIdx, slot] of activeSlotByPost.entries()) {
      if (!neededSet.has(postIdx)) {
        activeSlotByPost.delete(postIdx);
        slot.assignedIndex = -1;
        slot.cache.visible = false;
        slot.cache.opacity = 0;
        slot.cache.pe = 'none';
        slot.cache.isCenter = null;
        slot.el.style.visibility = 'hidden';
        slot.el.style.opacity = '0';
        slot.el.style.pointerEvents = 'none';
        slot.el.classList.remove('is-center');
        freeSlots.push(slot);
      }
    }

    // 3. Assign free slots to newly visible indices
    for (const postIdx of neededSet) {
      if (!activeSlotByPost.has(postIdx)) {
        const slot = freeSlots.pop();
        if (!slot) break;
        hydrateCardSlot(slot, postIdx);
        activeSlotByPost.set(postIdx, slot);
      }
    }

    // 4. Position ONLY the active virtualized slots!
    const cullLimit = state.metrics.isMobile ? 2.35 : 3.0;

    for (const [postIdx, slot] of activeSlotByPost.entries()) {
      const card = slot.el;
      const cache = slot.cache;
      const d = getWrappedOffset(postIdx, state.position);
      const absD = Math.abs(d);

      if (absD > cullLimit) {
        if (cache.visible !== false) {
          cache.visible = false;
          card.style.visibility = 'hidden';
          card.style.opacity = '0';
          card.style.pointerEvents = 'none';
          cache.opacity = 0;
          cache.pe = 'none';
        }
        continue;
      }

      if (cache.visible !== true) {
        cache.visible = true;
        card.style.visibility = 'visible';
      }

      const pose = sampleCardPose(d, state.perspectiveBlend);

      let tx = pose.x;
      let ty = 0;
      let tz = pose.z;
      let rotY = pose.rotY;
      let rotZ = 0;
      let scale = pose.scale;
      let opacity = pose.opacity;

      if (state.isEntering) {
        const slotKey = String(clamp(Math.round(d), -3, 3));
        const vec = ENTRANCE_VECTORS[slotKey] || ENTRANCE_VECTORS['0'];
        const localT = clamp((elapsedEntrance - vec.delay) / (state.entranceDuration - 120), 0, 1);
        const easedPos = easeOutExpo(localT);
        const easedFade = easeOutQuint(localT);
        const travelFactor = state.metrics.isMobile ? 0.72 : 1;

        tx += vec.dx * travelFactor * (1 - easedPos);
        ty += vec.dy * travelFactor * (1 - easedPos);
        tz += vec.dz * (1 - easedPos);
        rotZ += vec.rotZ * (1 - easedPos);
        scale *= lerp(vec.scale, 1, easedPos);
        opacity *= easedFade;
      }

      card.style.transform =
        `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,${tz.toFixed(1)}px) ` +
        `rotateY(${rotY.toFixed(2)}deg) ` +
        (rotZ !== 0 ? `rotateZ(${rotZ.toFixed(2)}deg) ` : '') +
        `scale(${scale.toFixed(3)})`;

      const roundedOp = Math.round(opacity * 1000) / 1000;
      if (cache.opacity !== roundedOp) {
        cache.opacity = roundedOp;
        card.style.opacity = String(roundedOp);
      }

      const zIndex = (100 + absD * 10) | 0;
      if (cache.zIndex !== zIndex) {
        cache.zIndex = zIndex;
        card.style.zIndex = String(zIndex);
      }

      const pe = opacity > 0.18 ? 'auto' : 'none';
      if (cache.pe !== pe) {
        cache.pe = pe;
        card.style.pointerEvents = pe;
      }

      const isCenter = absD < 0.28;
      if (cache.isCenter !== isCenter) {
        cache.isCenter = isCenter;
        card.classList.toggle('is-center', isCenter);
      }
    }

    if (needsMoreFrames) {
      state.rafId = requestAnimationFrame(renderFrame);
    }
  }

  /* =========================================================================
     15. Optional Live Google Drive API v3 Auto-Fetch (if apiKey is configured)
     ========================================================================= */
  async function tryLiveDriveApiFetch() {
    if (!API_KEY || !FOLDER_ID) return;
    try {
      const fetched = [];
      let pageToken = '';
      do {
        const q = encodeURIComponent(`'${FOLDER_ID}' in parents and mimeType contains 'image/' and trashed = false`);
        const params =
          `q=${q}&fields=nextPageToken,files(id,name,modifiedTime)&pageSize=1000&key=${encodeURIComponent(API_KEY)}` +
          (pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '');
        const res = await fetch(`https://www.googleapis.com/drive/v3/files?${params}`);
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.files)) {
          for (const f of data.files) {
            const d = f.modifiedTime ? new Date(f.modifiedTime).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '';
            fetched.push({ id: f.id, name: f.name, date: d });
          }
        }
        pageToken = data.nextPageToken || '';
      } while (pageToken);

      if (fetched.length > 0) {
        const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
        fetched.sort((a, b) => collator.compare(a.name, b.name));
        POSTS = buildPostsFromFiles(fetched);
        TOTAL = POSTS.length;
        state.lastActiveIndex = -1;
        state.position = 0;
        state.targetPosition = 0;
        gridInitialized = false;
        buildUI();
        syncActiveMetadata(0);
        scheduleRender();
      }
    } catch (_) {
      // Silently fall back to pre-indexed drive-data.js
    }
  }

  /* =========================================================================
     16. Initialize & Observe Viewport
     ========================================================================= */
  updateResponsiveMetrics();
  buildUI();
  syncActiveMetadata(0);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    state.isEntering = false;
    appShell.classList.add('is-entered');
    scheduleRender();
  } else {
    startEntranceAnimation();
  }

  tryLiveDriveApiFetch();

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateResponsiveMetrics, 40);
  });
})();
