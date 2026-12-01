/**
 * Portfolio JavaScript - grid design
 * Julian Gomez - Creative Producer
 *
 * Used by the English page (index-en.html) and the German page
 * (index.html). All words stand in the pages; this file holds none.
 *
 * Features:
 * - Light and dark mode, switched by hand with the round button
 * - Menu button on small screens
 * - Project cards: a card opens its case study in a panel below its row
 * - Large picture view for the gallery pictures
 *
 * For check pictures: ?theme=dark or ?theme=light sets a mode,
 * ?open=soggy-moggy opens a project when the page loads.
 *
 * @version 4.0.0
 * @author Julian Gomez
 */

'use strict';

var openCard = null;   /* the card whose panel is open */
var viewerShots = [];  /* pictures of the gallery in the large view */
var viewerIndex = 0;

/* ---------- small helpers ---------- */

function byId(id) {
    return document.getElementById(id);
}

function each(list, action) {
    Array.prototype.forEach.call(list, action);
}

/* ---------- light and dark mode ---------- */

function currentMode() {
    var chosen = document.documentElement.getAttribute('data-theme');
    if (chosen) { return chosen; }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function switchMode() {
    var next = currentMode() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
        window.localStorage.setItem('theme', next);
    } catch (error) {
        /* The mode still changes; it is only not remembered */
    }
}

/* ---------- menu on small screens ---------- */

function toggleMenu() {
    var open = byId('menu').classList.toggle('is-open');
    byId('menu-button').setAttribute('aria-expanded', open ? 'true' : 'false');
}

function closeMenu() {
    byId('menu').classList.remove('is-open');
    byId('menu-button').setAttribute('aria-expanded', 'false');
}

/* ---------- project cards and their panels ---------- */

function buttonOf(card) {
    return card.querySelector('.card__open');
}

function panelOf(card) {
    return byId(buttonOf(card).getAttribute('aria-controls'));
}

/* Put the panel below the row of the chosen card */
function placePanel(panel, card) {
    var grid = byId('projects');
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
    var columns = window.getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    var index = cards.indexOf(card);
    var lastInRow = Math.min(cards.length - 1, Math.floor(index / columns) * columns + columns - 1);
    cards[lastInRow].after(panel);
}

/* A video starts again from a fresh copy, so it stops playing while
   its panel is closed */
function stopVideos(panel) {
    each(panel.querySelectorAll('iframe'), function (frame) {
        frame.replaceWith(frame.cloneNode(true));
    });
}

function closePanel() {
    if (!openCard) { return; }
    var panel = panelOf(openCard);
    panel.classList.remove('is-open');
    stopVideos(panel);
    openCard.classList.remove('is-open');
    buttonOf(openCard).setAttribute('aria-expanded', 'false');
    openCard = null;
}

/* Open the panel of a card; a second call for it closes the panel */
function togglePanel(card) {
    var wasOpen = openCard === card;
    closePanel();

    if (wasOpen) {
        /* Back to the card the reader came from */
        buttonOf(card).focus();
        card.scrollIntoView({ block: 'nearest' });
        return;
    }

    var panel = panelOf(card);
    placePanel(panel, card);
    panel.classList.add('is-open');
    card.classList.add('is-open');
    buttonOf(card).setAttribute('aria-expanded', 'true');
    openCard = card;
    panel.scrollIntoView({ block: 'start' });
}

function setUpCards() {
    each(document.querySelectorAll('.card'), function (card) {
        buttonOf(card).addEventListener('click', function () { togglePanel(card); });
        panelOf(card).querySelector('.panel__close').addEventListener('click', function () {
            togglePanel(card);
        });
    });

    /* Escape closes the open panel, unless the large view is open */
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && openCard && !byId('viewer').open) {
            togglePanel(openCard);
        }
    });

    /* Keep the panel under the right row when the width changes */
    window.addEventListener('resize', function () {
        if (openCard) { placePanel(panelOf(openCard), openCard); }
    });
}

/* ---------- large picture view ---------- */

function showShot() {
    var image = viewerShots[viewerIndex].querySelector('img');
    byId('viewer-picture').src = image.src;
    byId('viewer-picture').alt = image.alt;
}

function openViewer(button) {
    viewerShots = Array.prototype.slice.call(button.closest('.gal').querySelectorAll('.shot'));
    viewerIndex = viewerShots.indexOf(button);
    showShot();
    byId('viewer').showModal();
}

function stepViewer(step) {
    viewerIndex = (viewerIndex + step + viewerShots.length) % viewerShots.length;
    showShot();
}

function setUpViewer() {
    var viewer = byId('viewer');

    each(document.querySelectorAll('.shot'), function (button) {
        button.addEventListener('click', function () { openViewer(button); });
    });

    byId('viewer-close').addEventListener('click', function () { viewer.close(); });
    byId('viewer-prev').addEventListener('click', function () { stepViewer(-1); });
    byId('viewer-next').addEventListener('click', function () { stepViewer(1); });

    /* A click beside the picture closes the view */
    viewer.addEventListener('click', function (event) {
        if (event.target === viewer) { viewer.close(); }
    });

    viewer.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft') { stepViewer(-1); }
        if (event.key === 'ArrowRight') { stepViewer(1); }
    });
}

/* ---------- start ---------- */

function start() {
    byId('mode-button').addEventListener('click', switchMode);

    byId('menu-button').addEventListener('click', toggleMenu);
    each(document.querySelectorAll('#menu a'), function (link) {
        link.addEventListener('click', closeMenu);
    });

    setUpCards();
    setUpViewer();

    /* For check pictures: ?open=PROJECT opens a project on load */
    var asked = new URLSearchParams(window.location.search).get('open');
    var card = asked ? byId(asked) : null;
    if (card && card.classList.contains('card')) { togglePanel(card); }
}

document.addEventListener('DOMContentLoaded', start);
