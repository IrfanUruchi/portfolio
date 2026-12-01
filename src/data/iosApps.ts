import appStoreMetadata from './appStoreMetadata.json';

type AppStoreRelease={appStoreId:string;country:string;version:string|null;lastSuccessAt:string|null};
const appStoreReleases:Record<string,AppStoreRelease>=appStoreMetadata;
export type IOSApp={slug:string;name:string;shortDescription:string;description:string;appStore?:string;appStoreMetadataKey?:string;github?:string;icon?:string};

export const playAIgroundPrivacyPath = '/ios/playaiground/privacy-policy';
export const playAIgroundDescription = 'PlayAIground is an offline AI assistant for iPhone and iPad. An upcoming Apple Intelligence update adds on-device chat, document processing, and image creation.';

export const iosApps:IOSApp[]=[
  {slug:'engtoolbox',icon:'/assets/ios/engtoolbox.jpg',name:'EngToolBox',shortDescription:'Offline engineering utilities, reference notes, focus timers, and private wellbeing tools.',description:'EngToolBox 2.0 includes engineering calculators, reference notes, focus timers, and a private journal.',appStore:'https://apps.apple.com/us/app/engtoolbox/id6615082500'},
  {slug:'unitengconverter',icon:'/assets/ios/unitengconverter.jpg',name:'UnitEngConverter',shortDescription:'An iOS app for unit conversions and engineering calculations.',description:'An iOS app for unit conversions and engineering calculations.',appStore:'https://apps.apple.com/app/id6651829579'},
  {slug:'smart-study-planner',icon:'/assets/ios/smart-study-planner.jpg',name:'Smart Study Planner',shortDescription:'A study planner with editable schedules, focus sessions, and progress tracking.',description:'Smart Study Planner V2.0 proposes a schedule from your tasks, available study time, and breaks. You can review and edit it before saving.',appStoreMetadataKey:'smart-study-planner',github:'https://github.com/IrfanUruchi/Smart-Study-Planner'},
  {slug:'playaiground',icon:'/assets/ios/playaiground.jpg',name:'PlayAIground',shortDescription:playAIgroundDescription,description:playAIgroundDescription,appStore:'https://apps.apple.com/app/id6751442927'},
];

export const getIOSApp=(slug:string)=>iosApps.find(app=>app.slug===slug);

export const getAppStoreUrl=(app:IOSApp)=>{const release=app.appStoreMetadataKey?appStoreReleases[app.appStoreMetadataKey]:undefined;return app.appStore??(release?`https://apps.apple.com/${release.country}/app/id${release.appStoreId}`:undefined)};
export const getAppStoreRelease=(app:IOSApp)=>app.appStoreMetadataKey?appStoreReleases[app.appStoreMetadataKey]:undefined;
