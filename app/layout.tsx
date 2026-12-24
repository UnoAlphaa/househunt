import './globals.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'HouseHunt — house hunting, fees upfront',description:'Find houses in Abuja, Lagos, Kaduna and Port Harcourt with rent, total package and inspection fee shown upfront.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
