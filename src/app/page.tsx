import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Link
        href="/questionnaire"
        className="md:text-xl text-md font-lato p-3 md:p-4 hover:cursor-pointer hover:bg-muse-lavender rounded-xl transition-colors duration-100 bg-muse-mauve"
      >
        Start Questionnaire
      </Link>
    </div>
  );
}
