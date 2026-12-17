document.getElementById('open').onclick = () => browser.runtime.openOptionsPage();
document.getElementById('save').onclick = async () => {
  const button = document.getElementById('save');
  button.disabled = true;
  try {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url || !/^https?:\/\//i.test(tab.url)) {
      button.textContent = 'Cannot save this page';
      return;
    }
    const tree = await browser.bookmarks.getTree();
    const stack = [...tree];
    let existing = null;
    while (stack.length) {
      const node = stack.pop();
      if (node.url === tab.url) { existing = node; break; }
      if (node.children) stack.push(...node.children);
    }
    if (existing) {
      button.textContent = 'Already bookmarked';
      return;
    }
    await browser.bookmarks.create({
      parentId: 'unfiled_____',
      title: tab.title || tab.url,
      url: tab.url
    });
    button.textContent = '✓ Saved';
  } catch (error) {
    button.textContent = 'Save failed';
    console.error('Bookmark Vault popup save failed', error);
  } finally {
    button.disabled = false;
  }
};
