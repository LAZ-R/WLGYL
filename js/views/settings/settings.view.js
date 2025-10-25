import { APP_NAME } from "../../../app-properties.js";
import { pauseBgMusic, playBgMusic } from "../../app.js";
import { getSvgIcon } from "../../services/icons.service.js";
import { getThemesDom } from "../../services/settings-service.js";
import { getStorageDom, getUser, setUser } from "../../services/storage.service..js";
import { requestWakeLock } from "../../utils/wakelock.js";

// VARIABLES //////////////////////////////////////////////////////////////////////////////////////

const MAIN = document.getElementById('main');

// FUNCTIONS //////////////////////////////////////////////////////////////////////////////////////

export function render() {
  let user = getUser()
  MAIN.innerHTML = `
    <h1>Paramètres</h1>

    <div class="lzr-drawer lzr-margin-bottom">
      <div class="tile-header">
        ${getSvgIcon('palette', 'm')}
        <div>
          <span class="header-title">Thème</span>
        </div>
        <div class="tile-caret">
          ${getSvgIcon('chevron-right', 'm', null)}
        </div>
        <input type="checkbox">
      </div>
      <div class="expandable-wrapper">
        <div class="expandable-inner">
          <div class="inner-body">
            <div id="themesContainer" class="themes-container">
              ${getThemesDom()}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="lzr-drawer lzr-margin-bottom">
      <div class="tile-header">
        ${getSvgIcon('database', 'm')}
        <div>
          <span class="header-title">Stockage</span>
        </div>
        <div class="tile-caret">
          ${getSvgIcon('chevron-right', 'm', null)}
        </div>
        <input type="checkbox">
      </div>
      <div class="expandable-wrapper">
        <div class="expandable-inner">
          <div class="inner-body">
            ${getStorageDom()}
          </div>
        </div>
      </div>
    </div>

    <div class="setting-block">
      <span>Keep screen awake</span>
      <label class="switch">
        <input type="checkbox" onclick="onKeepScreenAwakeClick(event)" ${user.KEEP_SCREEN_AWAKE ? 'checked' : ''} />
        <span class="slider"></span>
      </label>
    </div>
    <div class="setting-block">
      <span>Background music</span>
      <label class="switch">
        <input type="checkbox" onclick="onBgMusicClick(event)" ${user.BG_MUSIC ? 'checked' : ''} />
        <span class="slider"></span>
      </label>
    </div>
    <div class="setting-block">
      <span>Sound effects</span>
      <label class="switch">
        <input type="checkbox" onclick="onSoundFxClick(event)" ${user.SOUND_FX ? 'checked' : ''} />
        <span class="slider"></span>
      </label>
    </div>

    <span style="margin: auto; margin-bottom: 0">Copyright ©2025-${new Date().getFullYear()} <a class="lzr-button lzr-flat lzr-primary" href="https://laz-r.github.io/store/" target="_blank">LAZ-R</a></span>
  `;
}

function onKeepScreenAwakeClick(event) {
  const isChecked = event.srcElement.checked;
  let user = getUser();
  user.KEEP_SCREEN_AWAKE = isChecked;
  setUser(user);
  if (isChecked) {
    requestWakeLock();
  }
}
window.onKeepScreenAwakeClick = onKeepScreenAwakeClick;

function onBgMusicClick(event) {
  const isChecked = event.srcElement.checked;
  let user = getUser();
  user.BG_MUSIC = isChecked;
  setUser(user);
  if (isChecked) {
    playBgMusic();
  } else {
    pauseBgMusic();
  }
}
window.onBgMusicClick = onBgMusicClick;

function onSoundFxClick(event) {
  const isChecked = event.srcElement.checked;
  let user = getUser();
  user.SOUND_FX = isChecked;
  setUser(user);
}
window.onSoundFxClick = onSoundFxClick;