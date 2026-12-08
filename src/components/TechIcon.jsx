const TechIcon = ({ img, techName, invert = false }) => {
  return (
    <div className="flex flex-col justify-center items-center gap-1 border-2 border-air-blue px-2 sm:px-5 py-2 rounded-lg h-full w-full transition hover:scale-105">
      <img
        src={img}
        alt=""
        className={`size-7 xl:size-10 object-contain ${invert ? 'invert' : ''}`}
      />
      <span className="text-air-blue text-sm text-center">
        {techName}
      </span>
    </div>
  );
};
export default TechIcon;
