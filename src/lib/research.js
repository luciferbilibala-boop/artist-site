import { catalogue } from './catalogue';
import { artist } from './published.mjs';
import { absolute } from '../films';

// Only previously public primary material. Publication records require a separate editorial review.
export async function research() {
  const group = (await catalogue()).find(g => g.slug === 'absence');
  const examples = ['absence-07', 'absence-08'].map(id => {
    const {title, year, medium, image, url, observation} = group.records.find(r => r.id === id);
    return {title, year, medium, image, url, observation};
  });
  return {
    artist, type:'Reading guide / 阅读导引',
    title:'Research / 研究', url:absolute('/research/'),
    intro:{
      zh:'白海东（Hydon BAI）将自己的独幅版画方法称为“确定性独幅版画”。在他的工作中，光影和纹理在压印前于版上逐步画出。',
      en:'Hydon BAI calls his approach Deterministic Monotype. He builds light, shadow and texture by hand on the plate before printing.'
    },
    series:group.name, seriesUrl:group.series, examples,
    readings:[
      {zh:'确定性独幅版画',en:'Deterministic Monotype',url:absolute('/method/'),kind:'方法 / Method'},
      {zh:'复制机制下的“确定性”重构',en:'Hydon BAI Method and the image in the post-digital age',url:absolute('/method/essay/'),kind:'官网文章 / Studio essay'},
      {zh:'幻觉的证据',en:'Evidence of the Illusion',url:absolute('/works/evidence-of-the-illusion/'),kind:'系列 / Series'},
      {zh:'作品档案',en:'Catalogue of works',url:absolute('/works/catalogue/'),kind:'档案 / Catalogue'}
    ]
  };
}
