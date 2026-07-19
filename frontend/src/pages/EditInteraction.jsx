export default function EditInteraction() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Edit Interaction
      </h1>

      <div className="bg-white p-8 rounded-xl shadow">

        <p className="mb-4">
          Here users can modify previously logged interactions.
        </p>

        <button className="bg-green-700 text-white px-6 py-3 rounded-lg">
          Update Interaction
        </button>

      </div>
    </div>
  );
}