import FormField from "../ui/FormField/FormField";

export default function EditModal({ model, type, setIsModalOpen }) {
  console.log(model);
  const renderModel = () => {
    switch (type) {
      case "comment":
        return (
          <>
            <h3 className="text-lg font-bold mb-4">update comment</h3>
            heloo 2
          </>
        );
      case "post":
        console.log(model);
        return (
          <>
            <h3 className="text-lg font-bold mb-4">update Post</h3>
            <img src={model.image} alt="" />
          </>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-2xl">
        {renderModel()}
      </div>
      <button onClick={() => setIsModalOpen(false)}>close</button>
    </div>
  );
}
