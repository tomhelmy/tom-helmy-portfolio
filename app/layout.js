import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: {
    default: "Tom Helmy | Human Resources & Recruiting",
    template: "%s | Tom Helmy",
  },
  description:
    "The professional portfolio of Tom Helmy, an HR and recruiting professional focused on talent acquisition, employee relations, learning and development, and compliance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
