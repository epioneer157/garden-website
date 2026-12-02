const demo = document.querySelector('.demo');
const tabList = demo.querySelector('.demo-tabs');
const tabs = Array.from(tabList.querySelectorAll('a'));
const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));

tabList.setAttribute('role', 'tablist');
demo.dataset.enhanced = '';

tabs.forEach((tab, index) => {
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panels[index].id);
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].tabIndex = 0;

  tab.addEventListener('click', (event) => {
    event.preventDefault();
    selectTab(index);
  });

  tab.addEventListener('keydown', (event) => {
    let next = index;
    switch (event.key) {
      case 'ArrowLeft':
        next = (index - 1 + tabs.length) % tabs.length;
        break;
      case 'ArrowRight':
        next = (index + 1) % tabs.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = tabs.length - 1;
        break;
      case ' ':
        event.preventDefault();
        selectTab(index);
        return;
      default:
        return;
    }
    event.preventDefault();
    selectTab(next);
    tabs[next].focus();
  });
});

function selectTab(activeIndex) {
  tabs.forEach((tab, index) => {
    const selected = index === activeIndex;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[index].hidden = !selected;
  });
}

function selectHashTab() {
  const linkedTab = tabs.findIndex((tab) => tab.hash === window.location.hash);
  if (linkedTab !== -1) selectTab(linkedTab);
}

selectTab(0);
selectHashTab();
window.addEventListener('hashchange', selectHashTab);
