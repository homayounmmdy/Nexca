/** Credit line required by the SimpleMaps licence of the svg-world-maps data. */
const MapAttribution = () => (
   <p className="text-xs text-base-content/50">
      Maps by{' '}
      <a
         href="https://www.npmjs.com/package/svg-world-maps"
         target="_blank"
         rel="noopener noreferrer"
         className="font-medium hover:text-primary"
      >
         svg-world-maps
      </a>
      , data ©{' '}
      <a
         href="https://simplemaps.com"
         target="_blank"
         rel="noopener noreferrer"
         className="font-medium hover:text-primary"
      >
         SimpleMaps
      </a>
   </p>
);

export default MapAttribution;
