const tabContainers = document.querySelectorAll('.tabs');
tabContainers.forEach(container => {
    
    const tabNavigation = container.querySelector('.tab__navigation');
    const tabContents = container.querySelector('.tab__contents');
    
    if (!tabNavigation || !tabContents) return;
    
    const tabs = tabNavigation.querySelectorAll('.tab');
    const contents = tabContents.querySelectorAll('.tab__content');
    
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('tab_active'));
        contents.forEach(c => c.classList.remove('tab__content_active'));
        tab.classList.add('tab_active');
        if (contents[index]) {
          contents[index].classList.add('tab__content_active');
        }
      });
    });
  });