export default function Searchbar() {
  return (
    <div className="flex justify-end mb-9">
      <input
        className="bg-white
        focus:border-sky-700 focus:outline-blue-50"
        type="text"
        name="search"
      />
    </div>
  );
}
