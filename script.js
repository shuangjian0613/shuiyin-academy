const pathwayData = {
  work: { title: '招聘筛选工具', body: '把岗位要求、简历信息和筛选标准放进同一条流程，减少重复阅读和手工整理。', tags: ['简历解析', '规则匹配', '结果报表'] },
  student: { title: '校园本地生活网页', body: '从学校周边真实需求出发，共创衣食住行娱乐地图，把 AI 技能变成一份能展示的作品集。', tags: ['求职作品', '网页共创', '生活场景'] },
  business: { title: '企业 AI 工作流', body: '围绕团队的真实流程，定制知识库、数据报表、公文辅助或其他可复用的 AI 产品。', tags: ['流程改造', '定制产品', '长期咨询'] }
};

const caseData = {
  work: { number: 'CASE / 01', type: '职场效率', result: '把重复筛选，变成一条可复用的 AI 流程', context: '人事、客服、行政每天面对大量重复阅读、整理和回复。', delivery: '招聘筛选、信息归类、知识库和数据报表按需求组合。', method: '先找到最耗时的重复动作，再用 AI 拆成输入、判断、输出三个环节。', note: '适合白领、人事、客服、运营' },
  content: { number: 'CASE / 02', type: '内容运营', result: '从平台调研，到作品发布，再到数据复盘', context: '抖音和小红书内容不能只凭感觉，需要先看用户、平台和高赞作品。', delivery: '抖音口播用钩子、痛点、反转、行动指令；小红书图文用封面、信息密度、互动。', method: '调研 → 拆解 → 创作 → 发布 → 收反馈 → 复盘，让内容变成可迭代系统。', note: '抖音 / 小红书调研与复盘工作流' },
  student: { number: 'CASE / 03', type: '大学生实战', result: '把校园需求，变成一份能展示的作品集', context: '学生需要求职技能，也需要一个真实项目证明自己会做。', delivery: '共创学校周边衣食住行娱乐网页，也可延展到求职工具和个人知识库。', method: '从身边真实问题开始，边学 AI，边完成一个别人看得懂、自己讲得清的产品。', note: '求职、技能学习、生活化 AI' },
  business: { number: 'CASE / 04', type: '企业团队', result: '让 AI 进入业务，而不是停留在培训现场', context: '企业知道要用 AI，但缺少和现有业务流程相连的落地点。', delivery: '根据部门需求定制招聘筛选、数据报表、公文辅助和知识库。', method: '先梳理业务目标和数据入口，再选择模型与工具，最后用结果反推流程。', note: '企业定制产品与长期咨询' }
};

document.querySelectorAll('.pathway').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.pathway').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const data = pathwayData[button.dataset.panel];
    document.querySelector('.pathway-detail h3').textContent = data.title;
    document.querySelector('.pathway-detail p').textContent = data.body;
    document.querySelector('.detail-tags').innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join('');
  });
});

document.querySelectorAll('.case-tab').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.case-tab').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const data = caseData[button.dataset.case];
    ['number', 'type', 'result', 'context', 'delivery', 'method', 'note'].forEach((key) => {
      document.getElementById(`case-${key}`).textContent = data[key];
    });
  });
});

document.querySelectorAll('.nav-tab').forEach((button) => {
  button.addEventListener('click', () => {
    const view = button.dataset.view;
    document.querySelectorAll('.nav-tab').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.content-section').forEach((section) => {
      section.classList.toggle('active', section.classList.contains(`view-${view}`));
    });
  });
});
