async function saveBookmark(url, title) {
  if (!url || !/^https?:\/\//i.test(url)) return { saved: false, reason: 'unsupported-url' };
  try { new URL(url); } catch { return { saved: false, reason: 'invalid-url' }; }
  const tree = await browser.bookmarks.getTree();
  const stack = [...tree];
  while (stack.length) {
    const node = stack.pop();
    if (node.url === url) return { saved: false, reason: 'already-saved', id: node.id };
    if (node.children) stack.push(...node.children);
  }
  const bookmark = await browser.bookmarks.create({
    parentId: 'unfiled_____',
    title: title || url,
    url
  });
  return { saved: true, id: bookmark.id };
}

browser.runtime.onInstalled.addListener(async () => {
  const data = await browser.storage.local.get('vaultMeta');
  if (!data.vaultMeta) await browser.storage.local.set({ vaultMeta: {} });

  if (browser.contextMenus) {
    await browser.contextMenus.removeAll();
    await browser.contextMenus.create({
      id: 'bookmark-vault-save-link',
      title: 'Save link to Bookmark Vault',
      contexts: ['link']
    });
    await browser.contextMenus.create({
      id: 'bookmark-vault-save-page',
      title: 'Save page to Bookmark Vault',
      contexts: ['page']
    });
  }
});

if (browser.contextMenus?.onClicked) {
  browser.contextMenus.onClicked.addListener(async (info, tab) => {
    const isLink = info.menuItemId === 'bookmark-vault-save-link';
    const url = isLink ? info.linkUrl : (tab?.url || info.pageUrl);
    const title = isLink ? (info.linkText || url) : (tab?.title || url);
    try {
      const result = await saveBookmark(url, title);
      console.info(result.saved ? 'Bookmark Vault: saved' : `Bookmark Vault: ${result.reason}`);
    } catch (error) {
      console.error('Bookmark Vault context-menu save failed', error);
    }
  });
}

if (browser.commands?.onCommand) {
  browser.commands.onCommand.addListener(command => {
    if (command === 'open-vault') browser.runtime.openOptionsPage();
  });
}
