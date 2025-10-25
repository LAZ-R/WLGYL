// VARIABLES //////////////////////////////////////////////////////////////////////////////////////

import { CURRENT_ITEM } from "../../app.js";
import { getItemContainer } from "../../services/items.service.js";

const MAIN = document.getElementById('main');

// FUNCTIONS //////////////////////////////////////////////////////////////////////////////////////

export function render() {
  const loremIpsum = `
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vitae imperdiet est, nec fringilla sem. Donec lectus ex, dignissim non vestibulum et, consectetur vitae erat. Phasellus et tortor nec risus semper rutrum porta vitae odio. Sed at mollis turpis. Integer pulvinar lobortis mi, lobortis dictum mi commodo in. Fusce augue metus, scelerisque ac molestie et, ultricies vitae purus. Sed at pharetra augue, at eleifend metus.
      <br>
      Aenean lorem odio, fringilla et hendrerit nec, hendrerit et felis. Maecenas interdum porta tellus, nec ultrices lectus commodo sit amet. Vivamus a turpis metus. Nunc mattis velit non enim aliquam volutpat. Aenean eleifend risus sed augue facilisis, congue pretium ipsum consequat. Suspendisse eu nulla placerat, mattis nisl eu, feugiat nisl. Nulla felis risus, aliquet eu posuere eu, imperdiet sed velit. Sed ac tellus cursus, mollis sapien id, dapibus nisl. Proin mauris nisi, blandit quis efficitur vulputate, venenatis ut nisl. Phasellus viverra quis nunc iaculis rutrum. Duis at tortor convallis, eleifend nunc venenatis, dapibus neque. Duis imperdiet mollis lacus mattis bibendum. Curabitur sit amet tellus gravida, viverra libero id, tincidunt orci.
    </p>
  `;      
  const options = `
    <option value="option 1" selected>option 1</option>
    <option value="option 2">option 2</option>
  `;

  MAIN.innerHTML = `
    <!-- MAIN DISPLAY CONTAINER -->
    <div class="main-display-container">

      <div class="main-bg"></div>

      <div id="mainNoTrade" class="main-no-trade">
        <div class="meme-text">
          <span class="stroke">you have:</span>
          <span class="fill">you have:</span>
        </div>
        <div id="currentItemContainer" class="item-container">
          ${getItemContainer(CURRENT_ITEM)}
        </div>
      </div>

      <div id="mainTrade" class="main-dual-container hidden">
        <div class="main-single-container">
          <div class="meme-text">
            <span class="stroke">i receive:</span>
            <span class="fill">i receive:</span>
          </div>
      
          <div id="tradeOfferCurrentItemContainer" class="item-container hidden">
            <div class="meme-text">
              <span class="stroke">lemons (1kg)</span>
              <span class="fill">lemons (1kg)</span>
            </div>
          </div>
        </div>
      
        <div class="main-single-container">
          <div class="meme-text">
            <span class="stroke">you receive:</span>
            <span class="fill">you receive:</span>
          </div>
      
          <div id="tradeOfferPotentialItemContainer" class="item-container hidden">
            <div class="meme-text">
              <span class="stroke">container terminal equipment set (RTGs + reachstackers)</span>
              <span class="fill">container terminal equipment set (RTGs + reachstackers)</span>
            </div>
          </div>
        </div>
      </div>

      <div id="tradeAlert" class="trade-alert hidden">⚠️TRADE OFFER⚠️</div>
      <div id="tradeGuy" class="trade-guy hidden"></div>

    </div>

    <div id="mainButtonsContainer" class="main-buttons-container"></div>
  `;
}