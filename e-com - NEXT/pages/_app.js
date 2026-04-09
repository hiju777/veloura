import Head from "next/head";
import './style.css'
import Navbar from "../app/components/Navbar";
import Footer from "../app/components/Footer"
export default function MyApp({ Component, pageProps, router }) {
  const route = router.pathname;

  const pageTitles = {
    "/about": "About |  veloura",
    "/contact": "Contact | Veloura",
  };

  return (
    <>
      <Head>
        <title>{pageTitles[route] || "Veloura"}</title>
      </Head>
      <Navbar/>  
      <Component {...pageProps} />
      <Footer/>
    </>
  );
}
