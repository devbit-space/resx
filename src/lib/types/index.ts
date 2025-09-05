export interface IOption {
  value: string | number;
  label: string;
}

export interface IStateList {
  value: string;
  key: string;
}

export interface IGeo {
  lat: number;
  lng: number;
}

export interface IAddress {
  _id: string;
  street1: string;
  street2?: string;
  city: string;
  latitude: number;
  longitude: number;
  zip: string;
  state: string;
  country: string;
  isResidential: boolean;
  additionalInfo: string;
  validate: boolean;
}

export interface ILocation {
  activity: {
    confidence: number;
    type: string;
  };
  battery: {
    is_charging: boolean;
    level: number;
  };
  coords: ICoords;
  extras: { [key: string]: unknown };
  is_moving: boolean;
  mock: boolean;
  odometer: number;
  timestamp: string;
  uuid: string;
  updated: Date;
}

export interface ICoords {
  accuracy: number;
  altitude: number;
  altitude_accuracy: number;
  ellipsoidal_altitude: number;
  floor: number;
  heading: number;
  heading_accuracy: number;
  latitude: number;
  longitude: number;
  speed: number;
  speed_accuracy: number;
}
