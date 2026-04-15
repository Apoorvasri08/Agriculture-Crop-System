// CropTypeSelector.jsx

import PropTypes from 'prop-types';
 // Create a CSS file for styling if needed

const CropTypeSelector = ({ cropTypes, selectedCropType, onCropTypeChange }) => {
  return (
    <div className="crop-type-selector">
      <label htmlFor="crop-type">Select Crop Type:</label>
      <select
        id="crop-type"
        value={selectedCropType}
        onChange={(e) => onCropTypeChange(e.target.value)}
      >
        <option value="">All Crops</option>
        {cropTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
    </div>
  );
};

CropTypeSelector.propTypes = {
  cropTypes: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedCropType: PropTypes.string.isRequired,
  onCropTypeChange: PropTypes.func.isRequired,
};

export default CropTypeSelector;
