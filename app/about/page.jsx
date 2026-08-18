import AboutPage from "@/components/about-page";

export const metadata = {
  title: "About Us | User greeting",
  description:
    "Learn about BudgetCars — Boston's trusted used car dealership since 2012. Certified pre-owned vehicles, flexible financing and honest prices.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function About() {
  return <AboutPage />;
}
