import { configureStore } from "@reduxjs/toolkit";
import dashboardSlice from "./slices/dashboardSlice";
import citySlice from "./slices/citySlice";
import stateSlice from "./slices/stateSlice";
import vehiclebrandSlice from "./slices/vehiclebrandSlice";
import vehiclecolourSlice from "./slices/vehiclecolourSlice";
import featuremasterSlice from "./slices/featuremasterSlice";
import featurecategorymasterSlice from "./slices/featurecategorymasterSlice";
import vehiclebodytypemasterSlice from "./slices/vehiclebodytypemasterSlice";
import vehiclemasterSlice from "./slices/vehiclemasterSlice";
import vehiclevarientSlice from "./slices/vehiclevarientSlice";
import vehiclefeatureSlice from "./slices/vehiclefeatureSlice";
import vehiclegallerySlice from "./slices/vehiclegallerySlice";
import vehicleassigncolourSlice from "./slices/vehicleassigncolourSlice";
import vehiclepriceingSlice from "./slices/vehiclepriceingSlice";
import vehicleinputtypeSlice from "./slices/vehicleinputtypeSlice";
import vehicleimagetypeSlice from "./slices/vehicleimagetypeSlice";
import vehicletagSlice from "./slices/vehicletagSlice";
import vehiclefaqSlice from "./slices/vehiclefaqSlice";
import brandfaqSlice from "./slices/brandfaqSlice";
import vehiclesittingSlice from "./slices/vehiclesittingSlice";
import fueltypeSlice from "./slices/fueltypeSlice";
import transmissionSlice from "./slices/transmissionSlice";
import subvehicleSlice from "./slices/subvehicleSlice";
import usercategorySlice from "./slices/usercategorySlice";
import userserviceSlice from "./slices/userserviceSlice";
import userpaylevelSlice from "./slices/userpaylevelSlice";
import usercombinecategorySlice from "./slices/usercombinecategorySlice";
import entitlementSlice from "./slices/entitlementSlice";
import popularcomparecarSlice from "./slices/popularcomparecarSlice";
import otherchargesSlice from "./slices/otherchargesSlice";
import stateRTOSlice from "./slices/stateRTOSlice";
import IDVCalculatorSlice from "./slices/IDVCalculatorSlice";
import BhCalculatorSlice from "./slices/BhCalculatorSlice";
import InsuranceCitySlice from "./slices/InsuranceCitySlice";
import ThirdPartyPremiumSlice from "./slices/ThirdPartyPremiumSlice";
import FirstPartyPremiumSlice from "./slices/FirstPartyPremiumSlice";

// Bike-------------------------------------------------------------------------------------------------------------------------------------------------------

import bikebrandSlice from "./slices/Bike/bikebrandSlice";
import bikecolourSlice from "./slices/Bike/bikecolourSlice";
import bikefeaturemasterSlice from "./slices/Bike/bikefeaturemasterSlice";
import bikefeaturecategorymasterSlice from "./slices/Bike/bikefeaturecategorymasterSlice";
import bikebodytypemasterSlice from "./slices/Bike/bikebodytypemasterSlice";
import bikemasterSlice from "./slices/Bike/bikemasterSlice";
import bikevarientSlice from "./slices/Bike/bikevarientSlice";
import bikefeatureSlice from "./slices/Bike/bikefeatureSlice";
import bikegallerySlice from "./slices/Bike/bikegallerySlice";
import bikeassigncolourSlice from "./slices/Bike/bikeassigncolourSlice";
import bikepriceingSlice from "./slices/Bike/bikepriceingSlice";
import bikeinputtypeSlice from "./slices/Bike/bikeinputtypeSlice";
import bikeimagetypeSlice from "./slices/Bike/bikeimagetypeSlice";
import biketagSlice from "./slices/Bike/biketagSlice";
import bikefaqSlice from "./slices/Bike/bikefaqSlice";
import bikebrandfaqSlice from "./slices/Bike/bikebrandfaqSlice";
import popularcomparebikeSlice from "./slices/Bike/popularcomparebikeSlice";


const store = configureStore({
    reducer: {


        dashboardSlice: dashboardSlice,
        citySlice: citySlice,
        stateSlice: stateSlice,
        featuremasterSlice: featuremasterSlice,
        featurecategorymasterSlice: featurecategorymasterSlice,
        vehiclebrandSlice: vehiclebrandSlice,
        vehiclecolourSlice: vehiclecolourSlice,
        vehiclemasterSlice: vehiclemasterSlice,
        vehiclevarientSlice: vehiclevarientSlice,
        vehiclefeatureSlice: vehiclefeatureSlice,
        vehiclegallerySlice: vehiclegallerySlice,
        vehiclebodytypemasterSlice: vehiclebodytypemasterSlice,
        vehiclepriceingSlice: vehiclepriceingSlice,
        vehiclefaqSlice: vehiclefaqSlice,
        brandfaqSlice: brandfaqSlice,
        vehicleinputtypeSlice: vehicleinputtypeSlice,
        vehicleimagetypeSlice: vehicleimagetypeSlice,
        vehicletagSlice: vehicletagSlice,
        subvehicleSlice: subvehicleSlice,
        transmissionSlice: transmissionSlice,
        fueltypeSlice: fueltypeSlice,
        vehicleassigncolourSlice: vehicleassigncolourSlice,
        vehiclesittingSlice: vehiclesittingSlice,
        usercategorySlice: usercategorySlice,
        usercombinecategorySlice: usercombinecategorySlice,
        userserviceSlice: userserviceSlice,
        userpaylevelSlice: userpaylevelSlice,
        entitlementSlice: entitlementSlice,
        popularcomparecarSlice: popularcomparecarSlice,
        otherchargesSlice: otherchargesSlice,
        stateRTOSlice: stateRTOSlice,
BhCalculatorSlice:BhCalculatorSlice,
IDVCalculatorSlice:IDVCalculatorSlice,
InsuranceCitySlice:InsuranceCitySlice,
ThirdPartyPremiumSlice:ThirdPartyPremiumSlice,
FirstPartyPremiumSlice:FirstPartyPremiumSlice,










        bikevarientSlice: bikevarientSlice,
        bikefeatureSlice: bikefeatureSlice,
        bikegallerySlice: bikegallerySlice,
        bikeassigncolourSlice: bikeassigncolourSlice,
        bikepriceingSlice: bikepriceingSlice,















        // bike-------------------------------------------------------------------------------------------------------------------------------------------------------------------

        bikebrandSlice: bikebrandSlice,
        bikecolourSlice: bikecolourSlice,
        bikefeaturemasterSlice: bikefeaturemasterSlice,
        bikebodytypemasterSlice: bikebodytypemasterSlice,
        bikefeaturecategorymasterSlice: bikefeaturecategorymasterSlice,
        bikemasterSlice: bikemasterSlice,
        bikeinputtypeSlice: bikeinputtypeSlice,
        bikeimagetypeSlice: bikeimagetypeSlice,
        biketagSlice: biketagSlice,
        bikefaqSlice: bikefaqSlice,
        bikebrandfaqSlice: bikebrandfaqSlice,
        popularcomparebikeSlice: popularcomparebikeSlice,


    }
})

export default store