const pathwayData = {
  work: { title: '招聘筛选工具', body: '把岗位要求、简历信息和筛选标准放进同一条流程，减少重复阅读和手工整理。', tags: ['简历解析', '规则匹配', '结果报表'] },
  student: { title: '校园本地生活网页', body: '从学校周边真实需求出发，共创衣食住行娱乐地图，把 AI 技能变成一份能展示的作品集。', tags: ['求职作品', '网页共创', '生活场景'] },
  business: { title: '企业 AI 工作流', body: '围绕团队的真实流程，定制知识库、数据报表、公文辅助或其他可复用的 AI 产品。', tags: ['流程改造', '定制产品', '长期咨询'] }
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
