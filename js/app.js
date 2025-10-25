import { APP_NAME, APP_VERSION } from "../app-properties.js";
import { getItemContainer, getItems, getRandomItemToTrade } from "./services/items.service.js";
import * as Router from "./router.js";
import { getSvgIcon } from "./services/icons.service.js";
import { getUser, setStorage, setUser } from "./services/storage.service..js";
import { setHTMLTitle, logAppInfos } from "./utils/UTILS.js";
import { requestWakeLock } from "./utils/wakelock.js";
import { ITEMS } from "./data/items.data.js";
import { getRandomIntegerBetween } from "./utils/math.utils.js";

// INITIALIZATION /////////////////////////////////////////////////////////////////////////////////


logAppInfos(APP_NAME, APP_VERSION);
setHTMLTitle(APP_NAME);
setStorage();

// Set user preferences
let user = getUser();
if (user.KEEP_SCREEN_AWAKE) {
  requestWakeLock();
}
document.getElementsByClassName('lzr')[0].style = `--theme: '${user.PREFERED_THEME}';`;

// BACKGROUND MUSIC
const bgMusic = new Audio();
bgMusic.src = './medias/audio/bg-music.mp3';   // chemin vers ton fichier .mp3
bgMusic.preload = 'auto';                              // demande au navigateur de charger le son
bgMusic.loop = true;
bgMusic.load();                                        // force explicitement le chargement

export function playBgMusic() {
  // on clone pour pouvoir le rejouer même si le précédent n'est pas fini
  let user = getUser();
  if (user.BG_MUSIC) {
    bgMusic.volume = .8;
    bgMusic.play();
  }
}
export function pauseBgMusic() {
  // on clone pour pouvoir le rejouer même si le précédent n'est pas fini
  bgMusic.pause();
}

// Vintage car horn
const vintageCarHorn = new Audio();
vintageCarHorn.src = './medias/audio/vintage-car-horn.mp3';   // chemin vers ton fichier .mp3
vintageCarHorn.preload = 'auto';                              // demande au navigateur de charger le son
vintageCarHorn.load();                                        // force explicitement le chargement

export function playVintageCarHorn() {
  // on clone pour pouvoir le rejouer même si le précédent n'est pas fini
  const clone = vintageCarHorn.cloneNode();
  let user = getUser();
  if (user.SOUND_FX) {
    clone.play();
  }
}

// Accept sound
const acceptSound = new Audio();
acceptSound.src = './medias/audio/accept.mp3';   // chemin vers ton fichier .mp3
acceptSound.preload = 'auto';                              // demande au navigateur de charger le son
acceptSound.load();                                        // force explicitement le chargement

export function playAcceptSound() {
  // on clone pour pouvoir le rejouer même si le précédent n'est pas fini
  const clone = acceptSound.cloneNode();
  clone.volume = .4;
  let user = getUser();
  if (user.SOUND_FX) {
    clone.play();
  }
}

// Decline sound
const declineSound = new Audio();
declineSound.src = './medias/audio/decline.mp3';   // chemin vers ton fichier .mp3
declineSound.preload = 'auto';                              // demande au navigateur de charger le son
declineSound.load();                                        // force explicitement le chargement

export function playDeclineSound() {
  // on clone pour pouvoir le rejouer même si le précédent n'est pas fini
  const clone = declineSound.cloneNode();
  clone.volume = .6;
  let user = getUser();
  if (user.SOUND_FX) {
    clone.play();
  }
}

// Set default layout
document.getElementById('header').innerHTML = `
<a href="/" class="centered-link"><img src="./medias/images/icon.png"/></a>
<span>${APP_NAME}</span>
<a href="/settings" class="lzr-button lzr-outlined lzr-square lzr-primary">${getSvgIcon('gear', 'm', 'var(--color--primary)')}</a>
`;

export let CURRENT_ITEM = ITEMS.find((item => item.id == user.CURRENT_ITEM_ID));

// EXECUTION //////////////////////////////////////////////////////////////////////////////////////
Router.renderURL(location.href);

function renderNoTradeIHM() {
  // Buttons
  document.getElementById('mainButtonsContainer').innerHTML = ``;
  
  document.getElementById('tradeOfferPotentialItemContainer').classList.add('hidden');
  document.getElementById('tradeOfferCurrentItemContainer').classList.add('hidden');
  
  document.getElementById('mainTrade').classList.add('hidden');
  
  document.getElementById('tradeAlert').classList.add('hidden');
  document.getElementById('tradeGuy').classList.add('hidden');

  setTimeout(() => {
    document.getElementById('currentItemContainer').innerHTML = `${getItemContainer(CURRENT_ITEM)}`;
    document.getElementById('mainNoTrade').classList.remove('hidden');
  }, 1500);
}

function getNewTrade() {
  const potentialItem = getRandomItemToTrade(CURRENT_ITEM);
  renderNewTradeIHM(potentialItem);
}

function renderNewTradeIHM(potentialItem) {
  playVintageCarHorn();
  // HIDE PREVIOUS
  document.getElementById('mainNoTrade').classList.add('hidden');
  
  setTimeout(() => {
    document.getElementById('tradeGuy').classList.remove('hidden');
    document.getElementById('tradeAlert').classList.remove('hidden');
  
    document.getElementById('tradeOfferCurrentItemContainer').innerHTML = `
      ${getItemContainer(CURRENT_ITEM)}
    `;
  
    document.getElementById('tradeOfferPotentialItemContainer').innerHTML = `
      ${getItemContainer(potentialItem)}
    `;
  
    setTimeout(() => {
      // FILL NEW
      document.getElementById('mainTrade').classList.remove('hidden');
  
      setTimeout(() => {
        document.getElementById('tradeOfferCurrentItemContainer').classList.remove('hidden');
  
        setTimeout(() => {
          document.getElementById('tradeOfferPotentialItemContainer').classList.remove('hidden');
  
          setTimeout(() => {
            document.getElementById('mainButtonsContainer').innerHTML = `
              <button class="lzr-button lzr-outlined lzr-error" onclick="onDeclineTradeClick()">decline offer</button>
              <button class="lzr-button lzr-solid lzr-primary" onclick="onAcceptTradeClick(${potentialItem.id})">accept offer</button>
            `;
          }, 1000);
        }, 1000);
      }, 1000);
      
  
    }, 1500);
  }, 200);
}


function onAcceptTradeClick(itemId) {
  playAcceptSound();
  const newItem = ITEMS.find((item) => item.id == itemId)
  CURRENT_ITEM = newItem;
  let user = getUser();
  user.CURRENT_ITEM_ID = newItem.id;
  setUser(user);
  renderNoTradeIHM();
  setNewTrade();
}
window.onAcceptTradeClick = onAcceptTradeClick;
function onDeclineTradeClick() {
  playDeclineSound();
  renderNoTradeIHM();
  setNewTrade()
}
window.onDeclineTradeClick = onDeclineTradeClick;

function onStartGameClick() {
  playBgMusic();
  document.getElementById('startScreen').style.display = 'none';
  setNewTrade()
}
window.onStartGameClick = onStartGameClick;

export function setNewTrade() {
  let rndTime = getRandomIntegerBetween(4000, 8000);
  setTimeout(() => {
    getNewTrade();
  }, rndTime);
}
