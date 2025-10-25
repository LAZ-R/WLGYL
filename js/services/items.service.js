import { ITEMS } from "../data/items.data.js";
import { getRandomIntegerBetween } from "../utils/math.utils.js";

/* 
  The Celestial Lemon
  The Transcendental Lemon
  The Ethereal Lemon
  The Omnipotent Lemon
  The Supreme Lemon
  The Ultimate Lemon
  The Legendary Lemon

  The Lemon of Ascendance
  The Lemon of Revelation
  The Lemon of Eternity
  The Lemon of Genesis
  The Lemon of Singularity
  The Lemon of Ascension
  The Lemon of Awakening
  The Lemon of the Forgotten Light
  The Lemon of Hyperion
  The Lemon of Dominion

  The Lemon of Ultimate Transcendence
  The Lemon of Ultimate Providence
  The Lemon of Infinite Ascendancy

  The Lemon of Infinite Transcendence
  The Lemon of Ultimate Awakening
*/

export function setItems() {
  let id = 0;
  for (let item of ITEMS) {
    item.id = id;
    id++;
  }
}
setItems();

export function getItems() {
  return ITEMS;
}

// ##f5c60f


export function getItemContainer(item) {
  return `
      <div class="meme-text">
        <span class="stroke">${item.name}</span>
        <span class="fill">${item.name}</span>
      </div>
  `;
}

export function getRandomItemToTrade(currentItem) {
  let newItem = null;
  let availableItems = [];
  // First time
  if (currentItem.category == 0) {
    for (let item of ITEMS) {
      if (item.category == currentItem.category + 1 && item.id != currentItem.id) {
        availableItems.push(item);
      }
    }
  }
  // category 1 -> pas de retour à 0
  if (currentItem.category == 1) {
    for (let item of ITEMS) {
      if ((item.category == currentItem.category || item.category == currentItem.category + 1) && item.id != currentItem.id) {
        if (item.category == currentItem.category + 1) {
          availableItems.push(item);
          availableItems.push(item);
        } else {
          availableItems.push(item);
        }
      }
    }
  }
  // Normal
  if (currentItem.category >= 2 && currentItem.category != 102) {
    for (let item of ITEMS) {
      if ((item.category == currentItem.category - 1 || item.category == currentItem.category || item.category == currentItem.category + 1) && item.id != currentItem.id) {
        if (item.category == currentItem.category + 1) {
          availableItems.push(item);
          availableItems.push(item);
        } else {
          availableItems.push(item);
        }
      }
    }
  }

  newItem = availableItems[getRandomIntegerBetween(0, availableItems.length - 1)];
  return newItem;
}