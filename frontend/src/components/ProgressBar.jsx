export default function ProgressBar({ percent }) {
  return (
    <div className="space-y-2 pt-2">
      <div className="flex justify-between text-sm font-medium text-gray-600">
        <span>Progress</span>
        <span>{progress}%</span>
      </div>

      <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
        <div
          className="bg-green-500 h-2 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
