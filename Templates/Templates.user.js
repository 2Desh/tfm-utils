// ==UserScript==
// @name         Templates
// @namespace    Deshofor
// @version      1.0.2
// @author       Deshofor
// @description  Response templates for atelier801 forums
// @homepageURL  https://github.com/2Desh/tfm-utils/tree/main/Templates
// @updateURL    https://raw.githubusercontent.com/2Desh/tfm-utils/main/Templates/Templates.user.js
// @downloadURL  https://raw.githubusercontent.com/2Desh/tfm-utils/main/Templates/Templates.user.js
// @match        *://atelier801.com/*
// @match        *://www.atelier801.com/*
// @run-at       document-idle
// @grant         GM_getValue
// @grant         GM_setValue
// @grant         GM_addStyle
// ==/UserScript==

(() => {
  'use strict';

  GM_addStyle(String.raw`#a801tm-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  color: #333;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 20px;
}

#a801tm-overlay[hidden] {
  display: none !important;
}

#a801tm-overlay,
#a801tm-overlay * {
  box-sizing: border-box;
}

#a801tm-overlay .a801tm-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
}

#a801tm-overlay .a801tm-modal.modal {
  display: block;
  position: fixed;
  top: -25%;
  left: 50%;
  z-index: 2147483001;
  width: 800px;
  max-width: calc(100vw - 32px);
  max-height: 86vh;
  margin-left: -400px;
  overflow: hidden;
  background-color: #fff;
  border: 1px solid #999;
  border: 1px solid rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  outline: 0;
  box-shadow: 0 3px 7px rgba(0, 0, 0, 0.3);
  background-clip: padding-box;
  opacity: 0;
  transition: opacity .3s linear, top .3s ease-out;
}

#a801tm-overlay .a801tm-modal.modal.in {
  top: 10%;
  opacity: 1;
}

#a801tm-overlay .modal-header {
  min-height: 20px;
  padding: 9px 15px;
  border-bottom: 1px solid #eee;
}

#a801tm-overlay .modal-header h3 {
  margin: 0;
  font-size: 18px;
  line-height: 24px;
  font-weight: bold;
}

#a801tm-overlay .a801tm-body {
  display: flex;
  gap: 16px;
  max-height: calc(86vh - 125px);
  padding: 15px;
  overflow: auto;
}

#a801tm-overlay .a801tm-sidebar {
  display: flex;
  flex: 0 0 205px;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
}

#a801tm-overlay .a801tm-list {
  min-height: 115px;
  max-height: 46vh;
  overflow: auto;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: #fff;
}

#a801tm-overlay .a801tm-list-empty {
  padding: 12px;
  color: #777;
  font-size: 13px;
}

#a801tm-overlay .a801tm-item {
  display: block;
  width: 100%;
  padding: 7px 10px;
  border: 0;
  border-bottom: 1px solid #eee;
  background: #fff;
  color: #333;
  text-align: left;
  overflow-wrap: anywhere;
  cursor: pointer;
}

#a801tm-overlay .a801tm-item:last-child {
  border-bottom: 0;
}

#a801tm-overlay .a801tm-item:hover,
#a801tm-overlay .a801tm-item.selected {
  background: #f5f5f5;
  color: #0088cc;
}

#a801tm-overlay .a801tm-editor-pane {
  flex: 1 1 auto;
  min-width: 0;
}

#a801tm-overlay .a801tm-empty {
  padding: 45px 12px;
  color: #777;
  text-align: center;
}

#a801tm-overlay .a801tm-label {
  display: block;
  margin: 0 0 12px;
  color: #333;
  font-weight: bold;
}

#a801tm-overlay .a801tm-name {
  display: block;
  width: 100%;
  max-width: 100%;
  min-height: 40px;
  margin: 5px 0 14px;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 3px;
  background: #fff;
  color: #555;
  box-shadow: inset 0 1px 1px rgba(0, 0, 0, .075);
  font: 14px/20px "Helvetica Neue", Helvetica, Arial, sans-serif;
}

#a801tm-overlay .a801tm-text-label {
  margin-top: 0;
}

#a801tm-overlay .a801tm-text {
  display: block;
  width: 100%;
  max-width: 100%;
  margin: 5px 0 0;
  padding: 7px 8px;
  border: 1px solid #ccc;
  border-radius: 3px;
  background: #fff;
  color: #555;
  box-shadow: inset 0 1px 1px rgba(0, 0, 0, .075);
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 20px;
}

#a801tm-overlay .a801tm-text {
  min-height: 190px;
  resize: vertical;
  white-space: pre-wrap;
}

#a801tm-overlay .a801tm-placeholder-buttons {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: -5px 0 12px;
}

#a801tm-overlay .a801tm-token-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
#a801tm-overlay .a801tm-token {
  display: inline-block;
  padding: 2px 6px;
  border: 1px solid #e1e1e8;
  border-radius: 3px;
  background: #f7f7f9;
  color: #555;
  font: 11px/18px monospace;
  cursor: pointer;
}
#a801tm-overlay .a801tm-token:hover,
#a801tm-overlay .a801tm-token:focus {
  background: #e9e9ef;
  border-color: #bbb;
}

#a801tm-overlay .a801tm-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  align-items: center;
}

#a801tm-overlay .btn {
  display: inline-block;
  padding: 4px 12px;
  margin: 0;
  border: 1px solid #ccc;
  border-color: #e6e6e6 #e6e6e6 #bfbfbf;
  border-bottom-color: #b3b3b3;
  border-radius: 4px;
  background-color: #f5f5f5;
  background-image: linear-gradient(to bottom, #fff, #e6e6e6);
  background-repeat: repeat-x;
  color: #333;
  text-align: center;
  text-shadow: 0 1px 1px rgba(255, 255, 255, .75);
  vertical-align: middle;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 20px;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .2), 0 1px 2px rgba(0, 0, 0, .05);
}

#a801tm-overlay .btn:hover,
#a801tm-overlay .btn:focus {
  background-position: 0 0;
  color: #333;
  text-decoration: none;
  transition: none;
}

#a801tm-overlay .btn-info {
  border-color: #2f96b4;
  background-color: #49afcd;
  background-image: linear-gradient(to bottom, #5bc0de, #2f96b4);
  color: #fff;
  text-shadow: 0 -1px 0 rgba(0, 0, 0, .25);
}

#a801tm-overlay .btn-info:hover,
#a801tm-overlay .btn-info:focus {
  background-color: #2f96b4;
  color: #fff;
}

#a801tm-overlay .a801tm-status {
  min-height: 18px;
  margin-top: 9px;
  color: #468847;
  font-size: 12px;
}

#a801tm-overlay .a801tm-status.error {
  color: #b94a48;
}

#a801tm-overlay .a801tm-status.import-success {
  color: #468847;
  font-size: 22px;
  font-weight: bold;
  line-height: 28px;
}

#a801tm-overlay .a801tm-footer.modal-footer {
  display: flex !important;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  padding: 14px 10px 15px !important;
  margin: 0 !important;
  border-top: 1px solid #ddd;
  border-radius: 0 0 6px 6px;
  background-color: #f5f5f5;
  text-align: right;
  box-shadow: inset 0 1px 0 #fff;
}

#a801tm-overlay [hidden] {
  display: none !important;
}

#a801tm-overlay .a801tm-footer-left {
  display: flex;
  gap: 6px;
  align-items: center;
  margin: 0 !important;
  padding: 0 !important;
}

#a801tm-overlay .a801tm-close-footer {
  margin: 0 !important;
}

#a801tm-overlay .a801tm-footer::before,
#a801tm-overlay .a801tm-footer::after {
  display: none !important;
  content: none !important;
}

@media (max-width: 767px) {
  #a801tm-overlay .a801tm-modal.modal {
    left: 16px;
    width: calc(100vw - 32px);
    max-width: none;
    margin-left: 0;
  }

  #a801tm-overlay .a801tm-modal.modal.in {
    top: 3%;
  }

  #a801tm-overlay .a801tm-body {
    flex-direction: column;
    max-height: 78vh;
  }

  #a801tm-overlay .a801tm-sidebar {
    flex: 0 0 auto;
  }

  #a801tm-overlay .a801tm-list {
    min-height: 55px;
    max-height: 125px;
  }

  #a801tm-overlay .a801tm-text {
    min-height: 145px;
  }
}

#a801tm-overlay .a801tm-delete {
  color: #fff;
  background-image: none;
  background-color: #da4f49;
  border-color: #bd362f;
  text-shadow: none;
}
#a801tm-overlay .a801tm-delete:hover,
#a801tm-overlay .a801tm-delete:focus {
  background-position: 0 0;
  background-color: #bd362f;
  color: #fff;
  transition: none;
}
`);

  const INSTANCE_KEY = '__a801TemplatesV1';
  if (window[INSTANCE_KEY]) return;
  window[INSTANCE_KEY] = true;

  const STORAGE_KEY = 'a801_moderator_templates_v2';
  const BUTTON_CLASS = 'a801tm-trigger';
  const SELECTOR = 'textarea, input[type="text"], input:not([type])';

  let templates = [];
  let activeField = null;
  let activeSelection = { start: 0, end: 0 };
  let overlay = null;
  let dialog = null;
  let selectedId = null;
  let isNewTemplate = false;
  let storageReady = Promise.resolve();
  let closeTimer = null;
  let deleteConfirmTimer = null;
  let deleteConfirmId = null;

  async function storageGet() {
    return await GM_getValue(STORAGE_KEY, []);
  }

  async function storageSet(value) {
    await GM_setValue(STORAGE_KEY, value);
  }

  function makeId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function loadTemplates() {
    storageReady = storageGet()
      .then(items => {
        templates = Array.isArray(items)
          ? items
              .filter(item => item && typeof item.name === 'string' && typeof item.text === 'string')
              .map(item => ({
                id: String(item.id || makeId()),
                name: item.name,
                text: item.text
              }))
          : [];
      })
      .catch(error => {
        console.error('[Templates]', error);
        templates = [];
      });
    return storageReady;
  }

  function getProfileName(link) {
    if (!link) return '';
    try {
      return (new URL(link.href, location.href).searchParams.get('pr') || '').trim();
    } catch (_) {
      return '';
    }
  }

  function getAccountAndTarget() {
    const profileLinks = Array.from(document.querySelectorAll('a[href*="profile?pr="]'));
    const ownLink = profileLinks.find(link =>
        /my profile|mon profil|мой профиль/i.test(link.textContent || '')
    ) || document.querySelector('ul.menu-contextuel a[href*="profile?pr="], ul.liste-menu-contextuel a[href*="profile?pr="]');

    const ownNickname = getProfileName(ownLink);
    const ownMatch = ownNickname.match(/^(.*?)(#[0-9]{4})?$/);
    const own = ownMatch
        ? { nickname: ownNickname, nick: ownMatch[1], tag: ownMatch[2] || '' }
        : { nickname: '', nick: '', tag: '' };

    const candidates = [];

    const addCandidate = (value, includeOwn = false) => {
      const clean = (value || '').trim().replace(/\s*#\s*([0-9]{4})$/, '#$1');

      if (!clean || (!includeOwn && clean === ownNickname) || candidates.includes(clean)) return;
      if (!/^[\p{L}\p{N}_. -]+#[0-9]{4}$/u.test(clean)) return;

      candidates.push(clean);
    };

    const recipientField = document.getElementById('destinataire');
    if (recipientField) addCandidate(recipientField.value, true);

    const foundRecipient = document.querySelector('#destinataire_trouve a[href*="profile?pr="]');
    if (foundRecipient) addCandidate(getProfileName(foundRecipient), true);

    document
        .querySelectorAll('.cadre-sujet-titre a[href*="profile?pr="], .conversation a[href*="profile?pr="]')
        .forEach(link => addCandidate(getProfileName(link)));

    profileLinks.forEach(link => {
      if (link.closest('ul.menu-contextuel, ul.liste-menu-contextuel')) return;
      addCandidate(getProfileName(link));
    });

    for (const id of ['cibles', 'destinataires']) {
      const field = document.getElementById(id);
      if (!field || !field.value) continue;

      const matches = field.value.match(/[\p{L}\p{N}_. -]+#[0-9]{4}/gu) || [];
      matches.forEach(addCandidate);
    }

    const targetNickname = candidates[0] || '';
    const targetMatch = targetNickname.match(/^(.*?)(#[0-9]{4})$/);
    const target = targetMatch
        ? { nickname: targetNickname, nick: targetMatch[1], tag: targetMatch[2] }
        : { nickname: '', nick: '', tag: '' };

    return { own, target };
  }

  function replaceTokens(source) {
    const { target } = getAccountAndTarget();
    const fallbackTarget = { nickname: 'Nickname#1234', nick: 'Nickname', tag: '1234' };
    const resolvedTarget = target.nickname ? target : fallbackTarget;
    const now = new Date();

  function capitalizeNickname(value) {
      if (!value) return value;
      return value.charAt(0).toUpperCase() + value.slice(1);
    }

    const values = {
      '%nickname%': capitalizeNickname(resolvedTarget.nickname),
      '%nick%': capitalizeNickname(resolvedTarget.nick),
      '%tag%': resolvedTarget.tag.replace(/^#/, ''),
      '%date%': new Intl.DateTimeFormat(undefined).format(now),
      '%time%': new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(now),
      '%contact%': 'https://atelier801.com/contact'
    };

    const expanded = source.replace(
      /%nickname%|%nick%|%tag%|%date%|%time%|%contact%/g,
      token => values[token] ?? token
    );

    return expanded.replace(/%([^%\r\n]+#[0-9]{4})(direct|dm)?%/gi, (_token, account, directSuffix) => {
      const nickname = account.trim();
      if (!nickname) return _token;
      const encodedNickname = encodeURIComponent(nickname);
      const url = directSuffix
        ? `https://atelier801.com/new-dialog?ad=${encodedNickname}`
        : `https://atelier801.com/profile?pr=${encodedNickname}`;
      return `[url=${url}]${nickname}[/url]`;
    });
  }

  function getFieldForToolbar(toolbar) {
    const fieldId = toolbar.id.slice('outils_'.length);
    const fieldById = document.getElementById(fieldId);
    if (fieldById && fieldById.matches(SELECTOR)) return fieldById;

    const controls = toolbar.closest('.controls');
    const localField = controls && controls.querySelector(SELECTOR);
    if (localField && !localField.closest('#a801tm-overlay')) return localField;

    return null;
  }

  function rememberSelection(field) {
    if (!field) return;
    const length = String(field.value || '').length;
    try {
      activeSelection = {
        start: Number.isInteger(field.selectionStart) ? field.selectionStart : length,
        end: Number.isInteger(field.selectionEnd) ? field.selectionEnd : length
      };
    } catch (_) {
      activeSelection = { start: length, end: length };
    }
  }

  function insertAtSavedCursor(field, text) {
    if (!field || typeof field.value !== 'string') return;

    const valueLength = field.value.length;
    const start = Math.max(0, Math.min(activeSelection.start, valueLength));
    const end = Math.max(start, Math.min(activeSelection.end, valueLength));

    field.focus();
    if (typeof field.setRangeText === 'function') {
      field.setRangeText(text, start, end, 'end');
    } else {
      field.value = field.value.slice(0, start) + text + field.value.slice(end);
    }

    const cursor = start + text.length;
    try { field.setSelectionRange(cursor, cursor); } catch (_) { /* Unsupported input type. */ }

    field.dispatchEvent(new Event('input', { bubbles: true }));
    field.dispatchEvent(new Event('change', { bubbles: true }));
    rememberSelection(field);
  }

  function createModal() {
    if (overlay) return overlay;

    overlay = document.createElement('div');
    overlay.id = 'a801tm-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `
      <div class="a801tm-backdrop"></div>
      <section id="a801tm-dialog" class="modal fade ltr a801tm-modal" role="dialog" aria-modal="true" aria-labelledby="a801tm-title">
        <div class="modal-header">
          <h3 id="a801tm-title">Templates</h3>
        </div>
        <div class="modal-body a801tm-body">
          <aside class="a801tm-sidebar">
            <button type="button" class="btn btn-info a801tm-new">+ New template</button>
            <div class="a801tm-list" role="list"></div>
          </aside>
          <div class="a801tm-editor-pane">
            <div class="a801tm-empty" hidden></div>
            <div class="a801tm-editor" hidden>
              <label class="a801tm-label a801tm-name-label" for="a801tm-name">Template name</label>
              <input id="a801tm-name" class="a801tm-name" type="text" maxlength="100" autocomplete="off">
              <label class="a801tm-label a801tm-text-label">Template text
                <textarea class="a801tm-text" rows="9" spellcheck="true" placeholder="Type your template here."></textarea>
              </label>
              <div class="a801tm-placeholder-buttons" aria-label="Template placeholders">
                <div class="a801tm-token-row a801tm-token-row-main"></div>
                <div class="a801tm-token-row a801tm-token-row-account"></div>
              </div>
              <div class="a801tm-actions">
                <button type="button" class="btn btn-info a801tm-save">Save</button>
                <button type="button" class="btn a801tm-delete">Delete</button>
                <button type="button" class="btn a801tm-share">Share</button>
                <button type="button" class="btn btn-info a801tm-insert">Paste</button>
              </div>
            </div>
            <div class="a801tm-status" aria-live="polite"></div>
          </div>
        </div>
        <div class="modal-footer a801tm-footer">
          <div class="a801tm-footer-left"><button type="button" class="btn a801tm-export">Export</button>
          <button type="button" class="btn a801tm-import">Import</button>
          <input class="a801tm-file" type="file" accept=".json,application/json" hidden></div>
          <button type="button" class="btn a801tm-close-footer">Close</button>
        </div>
      </section>`;

    document.body.appendChild(overlay);
    dialog = overlay.querySelector('#a801tm-dialog');

    overlay.querySelectorAll('.a801tm-close-footer, .a801tm-backdrop')
      .forEach(element => element.addEventListener('click', () => closeModal(true)));
    overlay.querySelector('.a801tm-new').addEventListener('click', newTemplate);
    overlay.querySelector('.a801tm-save').addEventListener('click', saveCurrentTemplate);
    overlay.querySelector('.a801tm-delete').addEventListener('click', clearOrDeleteCurrentTemplate);
    overlay.querySelector('.a801tm-insert').addEventListener('click', insertCurrentTemplate);
    overlay.querySelector('.a801tm-share').addEventListener('click', shareCurrentTemplate);
    overlay.querySelector('.a801tm-export').addEventListener('click', exportTemplates);
    overlay.querySelector('.a801tm-import').addEventListener('click', () => {
      overlay.querySelector('.a801tm-file').click();
    });
    overlay.querySelector('.a801tm-file').addEventListener('change', importTemplates);
    setupPlaceholderPopup();

    overlay.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal(true);
      }
    });

    return overlay;
  }

  function setStatus(message, isError = false) {
    if (!overlay) return;
    const status = overlay.querySelector('.a801tm-status');
    status.textContent = message || '';
    status.classList.toggle('error', isError);
    status.classList.remove('import-success');
  }

  function renderList() {
    const list = overlay.querySelector('.a801tm-list');
    list.replaceChildren();

    if (!templates.length) {
      const empty = document.createElement('div');
      empty.className = 'a801tm-list-empty';
      empty.textContent = 'No templates yet.';
      list.appendChild(empty);
      return;
    }

    templates.forEach(template => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'a801tm-item' + (template.id === selectedId ? ' selected' : '');
      button.textContent = template.name || 'Untitled template';
      button.addEventListener('click', () => selectTemplate(template.id));
      button.addEventListener('dblclick', event => { event.preventDefault(); pasteTemplateById(template.id); });
      list.appendChild(button);
    });
  }

  function resetDeleteConfirmation() {
    if (deleteConfirmTimer !== null) {
      window.clearTimeout(deleteConfirmTimer);
      deleteConfirmTimer = null;
    }
    if (deleteConfirmId !== null && overlay) {
      const button = overlay.querySelector('.a801tm-delete');
      if (button) button.textContent = isNewTemplate ? 'Clear' : 'Delete';
    }
    deleteConfirmId = null;
  }

  function showEditor(visible) {
    resetDeleteConfirmation();
    overlay.querySelector('.a801tm-empty').hidden = visible;
    overlay.querySelector('.a801tm-editor').hidden = !visible;
    const deleteButton = overlay.querySelector('.a801tm-delete');
    deleteButton.hidden = !visible;
    deleteButton.textContent = isNewTemplate ? 'Clear' : 'Delete';
  }

  function selectTemplate(id) {
    resetDeleteConfirmation();
    const template = templates.find(item => item.id === id);
    if (!template) return;

    selectedId = id;
    isNewTemplate = false;
    overlay.querySelector('.a801tm-name').value = template.name;
    overlay.querySelector('.a801tm-text').value = template.text;
    showEditor(true);
    renderList();
    setStatus('');
  }

  function newTemplate() {
    resetDeleteConfirmation();
    selectedId = null;
    isNewTemplate = true;
    overlay.querySelector('.a801tm-name').value = '';
    overlay.querySelector('.a801tm-text').value = '';
    showEditor(true);
    renderList();
    setStatus('');
    overlay.querySelector('.a801tm-name').focus();
  }

  async function persistCurrentTemplate() {
    const name = overlay.querySelector('.a801tm-name').value.trim();
    const text = overlay.querySelector('.a801tm-text').value;
    if (!name) {
      setStatus('Please enter a template name.', true);
      overlay.querySelector('.a801tm-name').focus();
      return null;
    }

    const nextTemplates = templates.map(item => ({ ...item }));
    let savedTemplate;

    if (isNewTemplate) {
      savedTemplate = { id: makeId(), name, text };
      nextTemplates.push(savedTemplate);
    } else {
      savedTemplate = nextTemplates.find(item => item.id === selectedId);
      if (!savedTemplate) {
        setStatus('The selected template could not be found.', true);
        return null;
      }
      savedTemplate.name = name;
      savedTemplate.text = text;
    }

    try {
      await storageSet(nextTemplates);
      templates = nextTemplates;
      selectedId = savedTemplate.id;
      isNewTemplate = false;
      renderList();
      setStatus('Saved.');
      return savedTemplate;
    } catch (error) {
      setStatus(`Could not save template: ${error.message}`, true);
      return null;
    }
  }

  async function saveCurrentTemplate() {
    const saved = await persistCurrentTemplate();
    if (saved) selectTemplate(saved.id);
  }

  function clearOrDeleteCurrentTemplate() {
    if (isNewTemplate) {
      overlay.querySelector('.a801tm-name').value = '';
      overlay.querySelector('.a801tm-text').value = '';
      setStatus('');
      overlay.querySelector('.a801tm-name').focus();
      return;
    }

    if (!selectedId) return;
    const button = overlay.querySelector('.a801tm-delete');

    if (deleteConfirmId === selectedId && deleteConfirmTimer !== null) {
      resetDeleteConfirmation();
      deleteCurrentTemplate().catch(error => {
        console.error('[Templates] Delete failed:', error);
      });
      return;
    }

    resetDeleteConfirmation();
    const confirmingId = selectedId;
    deleteConfirmId = confirmingId;
    button.textContent = 'Sure?';
    deleteConfirmTimer = window.setTimeout(() => {
      if (deleteConfirmId === confirmingId && selectedId === confirmingId) {
        button.textContent = 'Delete';
      }
      deleteConfirmTimer = null;
      deleteConfirmId = null;
    }, 5000);
  }

  async function deleteCurrentTemplate() {
    if (isNewTemplate || !selectedId) return;
    const deletingId = selectedId;
    const template = templates.find(item => item.id === deletingId);
    if (!template) return;

    const nextTemplates = templates.filter(item => item.id !== deletingId);
    try {
      await storageSet(nextTemplates);
      templates = nextTemplates;
      selectedId = null;
      isNewTemplate = false;
      renderList();
      showEditor(false);
      setStatus('Template deleted.');
    } catch (error) {
      setStatus(`Could not delete template: ${error.message}`, true);
    }
  }

  async function insertCurrentTemplate() {
    const saved = await persistCurrentTemplate();
    if (!saved) return;

    if (!activeField || !activeField.isConnected) {
      setStatus('The original message field is no longer available.', true);
      return;
    }

    insertAtSavedCursor(activeField, replaceTokens(saved.text));
    closeModal(false);
  }

  function pasteTemplateById(id) {
    const template = templates.find(item => item.id === id);
    if (!template || !activeField || !activeField.isConnected) return;
    insertAtSavedCursor(activeField, replaceTokens(template.text));
    closeModal(false);
  }

  function setupPlaceholderPopup() {
    const container = overlay.querySelector('.a801tm-placeholder-buttons');
    const mainRow = overlay.querySelector('.a801tm-token-row-main');
    const accountRow = overlay.querySelector('.a801tm-token-row-account');
    const textArea = overlay.querySelector('.a801tm-text');
    if (!container || !mainRow || !accountRow || !textArea) return;
    const { target } = getAccountAndTarget();
    const sample = target.nickname || 'Nickname#1234';
    const match = sample.match(/^(.*)#([0-9]{4})$/);
    const nick = match ? match[1] : 'Nickname';
    const tag = match ? match[2] : '1234';
    const now = new Date();
    const directExample = `[url=https://atelier801.com/new-dialog?ad=${encodeURIComponent(sample)}]${sample}[/url]`;
    const profileExample = `[url=https://atelier801.com/profile?pr=${encodeURIComponent(sample)}]${sample}[/url]`;
    const mainItems = [
      ['%nickname%', sample], ['%nick%', nick], ['%tag%', tag],
      ['%date%', new Intl.DateTimeFormat(undefined).format(now)],
      ['%time%', new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit' }).format(now)],
      ['%contact%', 'https://atelier801.com/contact']
    ];
    const accountItems = [
      ['%Nickname#1234%', profileExample],
      ['%Nickname#1234direct%', directExample]
    ];

    function renderTokenRow(row, items) {
      row.replaceChildren();
      items.forEach(([token, example]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'a801tm-token';
        button.textContent = token;
        button.title = `${token} - ${example}`;
        button.addEventListener('click', () => {
          const start = textArea.selectionStart ?? textArea.value.length;
          const end = textArea.selectionEnd ?? start;
          textArea.setRangeText(token, start, end, 'end');
          textArea.dispatchEvent(new Event('input', { bubbles: true }));
          textArea.focus();
        });
        row.appendChild(button);
      });
    }

    renderTokenRow(mainRow, mainItems);
    renderTokenRow(accountRow, accountItems);
  }

  function shareCurrentTemplate() {
    const name = overlay.querySelector('.a801tm-name').value.trim();
    const text = overlay.querySelector('.a801tm-text').value;
    if (!name) return;

    const payload = {
      format: 'atelier801-moderator-templates',
      version: 1,
      templates: [{ name, text }]
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const safeName = name
        .replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_')
        .replace(/[. ]+$/g, '')
        .slice(0, 100) || 'template';
      link.href = url;
      link.download = `${safeName}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error('[Templates] Could not download template:', error);
    }
  }

  function exportTemplates() {
    const data = {
      format: 'atelier801-moderator-templates',
      version: 1,
      templates: templates.map(({ name, text }) => ({ name, text }))
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'templates.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('Export file created.');
  }

  async function importTemplates(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    try {
      const data = JSON.parse(await file.text());
      const incoming = Array.isArray(data) ? data : data.templates;
      if (!Array.isArray(incoming)) throw new Error('Invalid JSON template format.');

      const nextTemplates = templates.map(item => ({ ...item }));
      const names = new Set(nextTemplates.map(item => item.name.trim().toLocaleLowerCase()));
      let added = 0;

      incoming.forEach(item => {
        if (!item || typeof item.name !== 'string' || typeof item.text !== 'string') return;
        const name = item.name.trim();
        const key = name.toLocaleLowerCase();
        if (!name || names.has(key)) return;
        nextTemplates.push({ id: makeId(), name, text: item.text });
        names.add(key);
        added += 1;
      });

      await storageSet(nextTemplates);
      templates = nextTemplates;
      selectedId = null;
      isNewTemplate = false;
      renderList();
      showEditor(false);
      setStatus(`Imported ${added} templates!`);
      overlay.querySelector('.a801tm-status').classList.add('import-success');
    } catch (error) {
      setStatus(`Could not import file: ${error.message}`, true);
    } finally {
      event.target.value = '';
    }
  }

  async function openModal(field) {
    activeField = field;
    rememberSelection(field);
    await storageReady;
    createModal();
    setupPlaceholderPopup();

    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    overlay.hidden = false;
    selectedId = null;
    isNewTemplate = false;
    renderList();

    if (templates.length === 0) {
      newTemplate();
    } else {
      showEditor(false);
      setStatus('');
    }

    window.requestAnimationFrame(() => dialog.classList.add('in'));
  }

  function closeModal(restoreFocus = true) {
    if (!overlay || overlay.hidden) return;
    resetDeleteConfirmation();
    dialog.classList.remove('in');

    if (restoreFocus && activeField && activeField.isConnected) {
      activeField.focus();
      try {
        activeField.setSelectionRange(activeSelection.start, activeSelection.end);
      } catch (_) { /* Field does not support selection ranges. */ }
    }

    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      overlay.hidden = true;
      closeTimer = null;
    }, 320);
  }

  function addButton(toolbar) {
    if (toolbar.querySelector(`.${BUTTON_CLASS}`)) return;

    const field = getFieldForToolbar(toolbar);
    if (!field) return;

    const group = document.createElement('div');
    group.className = 'btn-group groupe-boutons-barre-outils a801tm-button-group';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = `btn btn-reduit ${BUTTON_CLASS}`;
    button.textContent = 'Templates';
    button.title = 'Insert a saved response template';

    const saveCursor = () => rememberSelection(getFieldForToolbar(toolbar));
    button.addEventListener('pointerdown', saveCursor);
    button.addEventListener('mousedown', saveCursor);
    button.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const currentField = getFieldForToolbar(toolbar);
      if (currentField) {
        openModal(currentField).catch(error => {
          console.error('[Templates] Could not open modal:', error);
        });
      }
    });

    group.appendChild(button);

    const previewGroup = Array.from(toolbar.children).find(child =>
      child.classList && child.classList.contains('btn-group') && child.querySelector('.btn-info')
    );
    toolbar.insertBefore(group, previewGroup || null);
  }

  function scanToolbars() {
    document.querySelectorAll('div[id^="outils_"]').forEach(addButton);
  }

  scanToolbars();
  const observer = new MutationObserver(scanToolbars);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  void loadTemplates();
})();