import Sidebar from "../components/Sidebar";

export const metadata = {
  title: "Media Storage System",
  description: "Cloud File Storage App",
};

export default function RootLayout({ children }) {

  return (

    <html lang="en">

      <body>

        <div className="flex">

          <Sidebar />

          <div className="flex-1 bg-gray-100 min-h-screen p-10">
            {children}
          </div>

        </div>

      </body>

    </html>

  );

}