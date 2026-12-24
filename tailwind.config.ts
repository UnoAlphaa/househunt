import type { Config } from 'tailwindcss';
const config: Config={content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],theme:{extend:{colors:{mist:'#eef4f3',slateteal:{DEFAULT:'#3d6b6b',dark:'#2c4f4f',light:'#dcebe8'}}}},plugins:[]};
export default config;
