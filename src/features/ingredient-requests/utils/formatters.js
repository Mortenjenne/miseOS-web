import { UNIT_OPTIONS } from '../utils/unitOptions';
import { REQUEST_TYPE_OPTIONS } from '../utils/requestTypes';
  
  const formatUnit = (unit) => {
    return UNIT_OPTIONS.find((o) => o.value === unit)?.label ?? unit;
  };

  const formatRequestType = (type) => {
    return REQUEST_TYPE_OPTIONS.find((o) => o.value === type)?.label ?? type;
  };

  export { formatUnit, formatRequestType };