



const apiEndPoints = {
  login: "admin/login",
  sendOtp: "admin/admin/forgot/password",
  submitOtp: "admin/admin/verifyotp",
  resetPassword: "admin/admin/reset/password",
  changePassword: "admin/changepassword-admin",


  getProfile: 'admin/get-admin',
  updateProfile: 'admin/update-admin',

  getDashboardDetails: "get-dashboard-details",

  //    city 
  getAllCity: "admin/admin/get-all-city",
  getAllCityActive: "admin/admin/get-all-city-active",
  getAllCityPopular: "admin/admin/get-all-popular-city",
  addCity: "admin/admin/add/city",
  editCity: 'admin/admin/update/city',
  deleteCity: 'admin/admin/delete/city',
  ActiveInactiveCity: 'admin/admin/update/activeinactive/city',
  getAllCityId: "admin/admin/get-all-city-stateid",

  //    state 
  getAllState: "admin/admin/get-all-state",
  getAllStateActive: "admin/admin/get-all-state-active",
  addState: "admin/admin/add/state",
  editState: 'admin/admin/update/state',
  deleteState: 'admin/admin/delete/state',
  ActiveInactiveState: 'admin/admin/update/activeinactive/state',

  //    feature master 
  getAllFeatureMaster: "admin/admin/get-all-featuremaster",
  getAllFeatureMasterActive: "admin/admin/get-all-featuremaster-active",
  addFeatureMaster: "admin/admin/add/featuremaster",
  editFeatureMaster: 'admin/admin/update/featuremaster',
  deleteFeatureMaster: 'admin/admin/delete/featuremaster',
  ActiveInactiveFeatureMaster: 'admin/admin/update/activeinactive/featuremaster',

  //    feature category master 
  getAllFeatureCategoryMaster: "admin/admin/get-all-featurecategorymaster",
  getAllFeatureCategoryMasterActive: "admin/admin/get-all-featurecategorymaster-active",
  addFeatureCategoryMaster: "admin/admin/add/featurecategorymaster",
  editFeatureCategoryMaster: 'admin/admin/update/featurecategorymaster',
  deleteFeatureCategoryMaster: 'admin/admin/delete/featurecategorymaster',
  ActiveInactiveFeatureCategoryMaster: 'admin/admin/update/activeinactive/featurecategorymaster',

  //    Vehicle Brand
  getAllVehicleBrand: "admin/admin/get-all-vehiclebrand",
  getAllVehicleBrandActive: "admin/admin/get-all-vehiclebrand-active",
  addVehicleBrand: "admin/admin/add/vehiclebrand",
  editVehicleBrand: 'admin/admin/update/vehiclebrand',
  ActiveInactiveVehicleBrand: 'admin/admin/update/activeinactive/vehiclebrand',
  deleteVehicleBrand: 'admin/admin/delete/vehiclebrand',

  //    Vehicle Colour
  getAllVehicleColour: "admin/admin/get-all-vehiclecolour",
  getAllVehicleColourActive: "admin/admin/get-all-vehiclecolour-active",
  addVehicleColour: "admin/admin/add/vehiclecolour",
  editVehicleColour: 'admin/admin/update/vehiclecolour',
  deleteVehicleColour: 'admin/admin/delete/vehiclecolour',
  ActiveInactiveVehicleColour: 'admin/admin/update/activeinactive/vehiclecolour',

  //    Vehicle Master
  getAllVehicleMaster: "admin/admin/get-all-vehiclemaster",
  getAllVehicleMasteActive: "admin/admin/get-all-vehiclemaster-active",
  getAllVehicleFeatureMasterByVehicleVarientSubvehicleID: "admin/admin/get-all-vehiclefeature-by-vehiclevarientsubvehicleid",
  addVehicleMaster: "admin/admin/add/vehiclemaster",
  editVehicleMaster: 'admin/admin/update/vehiclemaster',
  deleteVehicleMaster: 'admin/admin/delete/vehiclemaster',
  getAllVehicleMasteBrandId: 'admin/admin/get-all-vehiclemaster-brandid',
  getAllFeatureMasterByAssignTo: 'admin/admin/get-all-featuremaster-by-assignto',
  ActiveInactiveVehicleMaster: 'admin/admin/update/activeinactive/vehiclemaster',
  multipledeletevehicleMaster: 'admin/admin/multipledelete/vehiclemaster',


  //    Vehicle Varient
  getAllVehicleVarient: "admin/admin/get-all-vehiclevarient",
  getAllVehicleVarientActive: "admin/admin/get-all-vehiclevarient-active",
  getAllSubVehicleByVehicleId: "admin/admin/get-allsubVehicle_byVehicleMasterId",
  addVehicleVarient: "admin/admin/add/vehiclevarient",
  editVehicleVarient: 'admin/admin/update/vehiclevarient',
  deleteVehicleVarient: 'admin/admin/delete/vehiclevarient',
  ActiveInactiveVehicleVarient: 'admin/admin/update/activeinactive/vehiclevarient',
  multipledeletevehicleVariant: 'admin/admin/multipledelete/vehiclevarient',

  //    Vehicle Feature
  getAllVehicleFeature: "admin/admin/get-all-vehiclefeature",
  getAllVehicleFeatureActive: "admin/admin/get-all-vehiclefeature-active",
  addVehicleFeature: "admin/admin/add/vehiclefeature",
  editVehicleFeature: 'admin/admin/update/vehiclefeature',
  ActiveInactiveVehicleFeature: 'admin/admin/update/activeinactive/vehiclefeature',
  deleteVehicleFeature: 'admin/admin/delete/vehiclefeature',


  //    Vehicle Gallery
  getAllVehicleGallery: "admin/admin/get-all-vehiclegallery",
  getAllVehicleGalleryActive: "admin/admin/get-all-vehiclegallery-active",
  addVehicleGallery: "admin/admin/add/vehiclegallery",
  editVehicleGallery: 'admin/admin/update/vehiclegallery',
  ActiveInactiveVehicleGallery: 'admin/admin/update/activeinactive/vehiclegallery',
  deleteVehicleGallery: 'admin/admin/delete/vehiclegallery',
  multipledeletevehicleGallery: 'admin/admin/multipledelete/vehiclegallery',

  //    Vehicle Body Type
  getAllVehicleBodytypeMaster: "admin/admin/get-all-vehiclebodytype",
  getAllVehicleBodytypeMasterActive: "admin/admin/get-all-vehiclebodytype-active",
  addVehicleBodytypeMaster: "admin/admin/add/vehiclebodytype",
  editVehicleBodytypeMaster: 'admin/admin/update/vehiclebodytype',
  ActiveInactiveVehicleBodytypeMaster: 'admin/admin/update/activeinactive/vehiclebodytype',
  deleteVehicleBodytypeMaster: 'admin/admin/delete/vehiclebodytype',

  //    Vehicle Priceing
  getAllVehiclePriceing: "admin/admin/get-all-vehiclepriceing",
  getAllVehiclePriceingActive: "admin/admin/get-all-vehiclepriceing-active",
  addVehiclePriceing: "admin/admin/add/vehiclepriceing",
  editVehiclePriceing: 'admin/admin/update/vehiclepriceing',
  ActiveInactiveVehiclePriceing: 'admin/admin/update/activeinactive/vehiclepriceing',
  deleteVehiclePriceing: 'admin/admin/delete/vehiclepriceing',
  multipledeleteVehiclePriceing: 'admin/admin/multipledelete/vehiclepriceing',
  getmultipleidsforeditVehiclePriceing: 'admin/admin/get-multipleidsforedit/vehiclepriceing',
  multipleeditVehiclePriceing: 'admin/admin/multipleupdate/vehiclepriceing',
  //    Vehicle Faq
  getAllVehicleFaq: "admin/admin/get-all-vehiclefaq",
  getAllVehicleFaqActive: "admin/admin/get-all-vehiclefaq-active",
  addVehicleFaq: "admin/admin/add/vehiclefaq",
  editVehicleFaq: 'admin/admin/update/vehiclefaq',
  ActiveInactiveVehicleFaq: 'admin/admin/update/activeinactive/vehiclefaq',
  deleteVehicleFaq: 'admin/admin/delete/vehiclefaq',
  multipledeletevehicleFaq: 'admin/admin/multipledelete/vehiclefaq',

  //    Vehicle InputType
  getAllVehicleInputType: "admin/admin/get-all-vehicleinputtype",
  getAllVehicleInputTypeActive: "admin/admin/get-all-vehicleinputtype-active",
  addVehicleInputType: "admin/admin/add/vehicleinputtype",
  editVehicleInputType: 'admin/admin/update/vehicleinputtype',
  ActiveInactiveVehicleInputType: 'admin/admin/update/activeinactive/vehicleinputtype',
  deleteVehicleInputType: 'admin/admin/delete/vehicleinputtype',

  //    Vehicle ImageType
  getAllVehicleImageType: "admin/admin/get-all-vehicleimagetype",
  getAllVehicleImageTypeActive: "admin/admin/get-all-vehicleimagetype-active",
  addVehicleImageType: "admin/admin/add/vehicleimagetype",
  editVehicleImageType: 'admin/admin/update/vehicleimagetype',
  ActiveInactiveVehicleImageType: 'admin/admin/update/activeinactive/vehicleimagetype',
  deleteVehicleImageType: 'admin/admin/delete/vehicleimagetype',

  // Entitlement
  getAllEntitlement: "admin/admin/get-all-entitlement",
  getAllEntitlementActive: "admin/admin/get-all-entitlement-active",
  addEntitlement: "admin/admin/add/entitlement",
  editEntitlement: 'admin/admin/update/entitlement',
  ActiveInactiveEntitlement: 'admin/admin/update/activeinactive/entitlement',
  deleteEntitlement: 'admin/admin/delete/entitlement',

  // PopularCompareCar
  getAllPopularCompareCar: "admin/admin/get-all-popularcomparecar",
  getAllPopularCompareCarActive: "admin/admin/get-all-popularcomparecar-active",
  addPopularCompareCar: "admin/admin/add/popularcomparecar",
  editPopularCompareCar: 'admin/admin/update/popularcomparecar',
  ActiveInactivePopularCompareCar: 'admin/admin/update/activeinactive/popularcomparecar',
  deletePopularCompareCar: 'admin/admin/delete/popularcomparecar',

  //    BrandFaq
  getAllBrandFaq: "admin/admin/get-all-brandfaq",
  getAllBrandFaqActive: "admin/admin/get-all-brandfaq-active",
  addBrandFaq: "admin/admin/add/brandfaq",
  editBrandFaq: 'admin/admin/update/brandfaq',
  deleteBrandFaq: 'admin/admin/delete/brandfaq',
  ActiveInactiveBrandFaq: 'admin/admin/update/activeinactive/brandfaq ',
  multipledeletebrandFaq: 'admin/admin/multipledelete/brandfaq',

  //    Vehicle Assign Colour
  getAllVehicleAssignColour: "admin/admin/get-all-vehicleassigncolour",
  getAllVehicleAssignColourActive: "admin/admin/get-all-vehicleassigncolour-active",
  addVehicleAssignColour: "admin/admin/add/vehicleassigncolour",
  editVehicleAssignColour: 'admin/admin/update/vehicleassigncolour',
  deleteVehicleAssignColour: 'admin/admin/delete/vehicleassigncolour',
  ActiveInactiveVehicleAssignColour: 'admin/admin/update/activeinactive/vehicleassigncolour',
  multipledeleteVehicleAssignColour: 'admin/admin/multipledelete/vehicleassigncolour',

  //    Vehicle Tag
  getAllVehicleTag: "admin/admin/get-all-vehicletag",
  getAllVehicleTagActive: "admin/admin/get-all-vehicletag-active",
  addVehicleTag: "admin/admin/add/vehicletag",
  editVehicleTag: 'admin/admin/update/vehicletag',
  ActiveInactiveVehicleTag: 'admin/admin/update/activeinactive/vehicletag',
  deleteVehicleTag: 'admin/admin/delete/vehicletag',

  //    Transmission
  getAllTransmission: "admin/admin/get-all-transmission",
  getAllTransmissionActive: "admin/admin/get-all-transmission-active",
  addTransmission: "admin/admin/add/transmission",
  editTransmission: 'admin/admin/update/transmission',
  ActiveInactiveTransmission: 'admin/admin/update/activeinactive/transmission',
  deleteTransmission: 'admin/admin/delete/transmission',

  //    FuelType
  getAllFuelType: "admin/admin/get-all-fueltype",
  getAllFuelTypeActive: "admin/admin/get-all-fueltype-active",
  addFuelType: "admin/admin/add/fueltype",
  editFuelType: 'admin/admin/update/fueltype',
  ActiveInactiveFuelType: 'admin/admin/update/activeinactive/fueltype',
  deleteFuelType: 'admin/admin/delete/fueltype',

  //  Sub  Vehicle
  getAllSubVehicle: "admin/admin/get-all-subvehicle",
  getAllSubVehicleActive: "admin/admin/get-all-subvehicle-active",
  addSubVehicle: "admin/admin/add/subvehicle",
  editSubVehicle: 'admin/admin/update/subvehicle',
  ActiveInactiveSubVehicle: 'admin/admin/update/activeinactive/subvehicle',
  deleteSubVehicle: 'admin/admin/delete/subvehicle',
  multipledeletesubVehicle: 'admin/admin/multipledelete/subvehicle',

  //  Vehicle sitting
  getAllVehicleSitting: "admin/admin/get-all-vehiclesitting",
  getAllVehicleSittingActive: "admin/admin/get-all-vehiclesitting-active",
  addVehicleSitting: "admin/admin/add/vehiclesitting",
  editVehicleSitting: 'admin/admin/update/vehiclesitting',
  ActiveInactiveVehicleSitting: 'admin/admin/update/activeinactive/vehiclesitting',
  deleteVehicleSitting: 'admin/admin/delete/vehiclesitting',

  //    User Category
  getAllUserCategory: "admin/admin/get-all-usercategory",
  getAllUserCategoryActive: "admin/admin/get-all-usercategory-active",
  addUserCategory: "admin/admin/add/usercategory",
  editUserCategory: 'admin/admin/update/usercategory',
  ActiveInactiveUserCategory: 'admin/admin/update/activeinactive/usercategory',
  deleteUserCategory: 'admin/admin/delete/usercategory',

  //   User Service
  getAllUserService: "admin/admin/get-all-userservice",
  getAllUserServiceActive: "admin/admin/get-all-userservice-active",
  addUserService: "admin/admin/add/userservice",
  editUserService: 'admin/admin/update/userservice',
  ActiveInactiveUserService: 'admin/admin/update/activeinactive/userservice',
  deleteUserService: 'admin/admin/delete/userservice',

  //   User Paylevel
  getAllUserPaylevel: "admin/admin/get-all-userpaylevel",
  getAllUserPaylevelActive: "admin/admin/get-all-userpaylevel-active",
  addUserPaylevel: "admin/admin/add/userpaylevel",
  editUserPaylevel: 'admin/admin/update/userpaylevel',
  ActiveInactiveUserPaylevel: 'admin/admin/update/activeinactive/userpaylevel',
  deleteUserPaylevel: 'admin/admin/delete/userpaylevel',

  //    User Combine Category
  getAllUserCombineCategory: "admin/admin/get-all-usercombinecategory",
  getAllUserCombineCategoryActive: "admin/admin/get-all-usercombinecategory-active",
  addUserCombineCategory: "admin/admin/add/usercombinecategory",
  editUserCombineCategory: 'admin/admin/update/usercombinecategory',
  ActiveInactiveUserCombineCategory: 'admin/admin/update/activeinactive/usercombinecategory',
  deleteUserCombineCategory: 'admin/admin/delete/usercombinecategory',

  //  OtherCharges
  getAllOtherCharges: "admin/admin/get-all-otheracharges",
  getAllOtherChargesActive: "admin/admin/get-all-otheracharges-active",
  addOtherCharges: "admin/admin/add/otheracharges",
  editOtherCharges: 'admin/admin/update/otheracharges',
  ActiveInactiveOtherCharges: 'admin/admin/update/activeinactive/otheracharges',
  deleteOtherCharges: 'admin/admin/delete/otheracharges',
  multipledeleteOtherCharges: 'admin/admin/multipledelete/otheracharges',

  //  stateRTO
  getAllStateRTO: "admin/admin/get-all-stateRTO",
  getAllStateRTOActive: "admin/admin/get-all-stateRTO-active",
  addStateRTO: "admin/admin/add/stateRTO",
  editStateRTO: 'admin/admin/update/stateRTO',
  ActiveInactiveStateRTO: 'admin/admin/update/activeinactive/stateRTO',
  deleteStateRTO: 'admin/admin/delete/stateRTO',
  multipledeleteStateRTO: 'admin/admin/multipledelete/stateRTO',

  //  BhCalculator
  getAllBhCalculator: "admin/admin/get-all-bhCalculator",
  getAllBhCalculatorActive: "admin/admin/get-all-bhCalculator-active",
  addBhCalculator: "admin/admin/add/bhCalculator",
  editBhCalculator: 'admin/admin/update/bhCalculator',
  ActiveInactiveBhCalculator: 'admin/admin/update/activeinactive/bhCalculator',
  deleteBhCalculator: 'admin/admin/delete/bhCalculator',
  multipledeleteBhCalculator: 'admin/admin/multipledelete/bhCalculator',

   //  InsuranceCity
  getAllInsuranceCity: "admin/admin/get-all-insurancecity",
  getAllInsuranceCityActive: "admin/admin/get-all-insurancecity-active",
  addInsuranceCity: "admin/admin/add/insurancecity",
  editInsuranceCity: 'admin/admin/update/insurancecity',
  ActiveInactiveInsuranceCity: 'admin/admin/update/activeinactive/insurancecity',
  deleteInsuranceCity: 'admin/admin/delete/insurancecity',
  multipledeleteInsuranceCity: 'admin/admin/multipledelete/insurancecity',

   //  IDVCalculator
  getAllIDVCalculator: "admin/admin/get-all-idvcalculator",
  getAllIDVCalculatorActive: "admin/admin/get-all-idvcalculator-active",
  addIDVCalculator: "admin/admin/add/idvcalculator",
  editIDVCalculator: 'admin/admin/update/idvcalculator',
  ActiveInactiveIDVCalculator: 'admin/admin/update/activeinactive/idvcalculator',
  deleteIDVCalculator: 'admin/admin/delete/idvcalculator',
  multipledeleteIDVCalculator: 'admin/admin/multipledelete/idvcalculator',

   //  ThirdPartyPremium
  getAllThirdPartyPremium: "admin/admin/get-all-thirdpartypremium",
  getAllThirdPartyPremiumActive: "admin/admin/get-all-thirdpartypremium-active",
  addThirdPartyPremium: "admin/admin/add/thirdpartypremium",
  editThirdPartyPremium: 'admin/admin/update/thirdpartypremium',
  ActiveInactiveThirdPartyPremium: 'admin/admin/update/activeinactive/thirdpartypremium',
  deleteThirdPartyPremium: 'admin/admin/delete/thirdpartypremium',
  multipledeleteThirdPartyPremium: 'admin/admin/multipledelete/thirdpartypremium',

    //  FirstPartyPremium
  getAllFirstPartyPremium: "admin/admin/get-all-firstpartypremium",
  getAllFirstPartyPremiumActive: "admin/admin/get-all-firstpartypremium-active",
  addFirstPartyPremium: "admin/admin/add/firstpartypremium",
  editFirstPartyPremium: 'admin/admin/update/firstpartypremium',
  ActiveInactiveFirstPartyPremium: 'admin/admin/update/activeinactive/firstpartypremium',
  deleteFirstPartyPremium: 'admin/admin/delete/firstpartypremium',
  multipledeleteFirstPartyPremium: 'admin/admin/multipledelete/firstpartypremium',
  
  getBoats: "get-boats",
  addBoats: "add-boat",
  editBoats: "edit-boat",
  deleteBoats: "delete-boats",





  addActivity: "add-activity",
  editActivty: "edit-activity",
  getActivity: "get-all-activities",
  deleteActivity: "delete-activity",
  deleteActivityImage: "delete-activity-image",



  
// Bike---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------




  //  Bike  feature master 
  getAllBikeFeatureMaster: "admin/admin/get-all-bikefeaturemaster",
  getAllBikeFeatureMasterActive: "admin/admin/get-all-bikefeaturemaster-active",
  addBikeFeatureMaster: "admin/admin/add/bikefeaturemaster",
  editBikeFeatureMaster: 'admin/admin/update/bikefeaturemaster',
  deleteBikeFeatureMaster: 'admin/admin/delete/bikefeaturemaster',
  ActiveInactiveBikeFeatureMaster: 'admin/admin/update/activeinactive/bikefeaturemaster',

  //   bike feature category master 
  getAllBikeFeatureCategoryMaster: "admin/admin/get-all-bikefeaturecategorymaster",
  getAllBikeFeatureCategoryMasterActive: "admin/admin/get-all-bikefeaturecategorymaster-active",
  addBikeFeatureCategoryMaster: "admin/admin/add/bikefeaturecategorymaster",
  editBikeFeatureCategoryMaster: 'admin/admin/update/bikefeaturecategorymaster',
  deleteBikeFeatureCategoryMaster: 'admin/admin/delete/bikefeaturecategorymaster',
  ActiveInactiveBikeFeatureCategoryMaster: 'admin/admin/update/activeinactive/bikefeaturecategorymaster',

  //    Bike Brand
  getAllBikeBrand: "admin/admin/get-all-bikebrand",
  getAllBikeBrandActive: "admin/admin/get-all-bikebrand-active",
  addBikeBrand: "admin/admin/add/bikebrand",
  editBikeBrand: 'admin/admin/update/bikebrand',
  ActiveInactiveBikeBrand: 'admin/admin/update/activeinactive/bikebrand',
  deleteBikeBrand: 'admin/admin/delete/bikebrand',

  //    Bike Colour
  getAllBikeColour: "admin/admin/get-all-bikecolour",
  getAllBikeColourActive: "admin/admin/get-all-bikecolour-active",
  addBikeColour: "admin/admin/add/bikecolour",
  editBikeColour: 'admin/admin/update/bikecolour',
  deleteBikeColour: 'admin/admin/delete/bikecolour',
  ActiveInactiveBikeColour: 'admin/admin/update/activeinactive/bikecolour',

  //    Bike Master
  getAllBikeMaster: "admin/admin/get-all-bikemaster",
  getAllBikeMasteActive: "admin/admin/get-all-bikemaster-active",
  getAllBikeFeatureMasterByBikeVarientID: "admin/admin/get-all-bikefeature-by-bikevarientid",
  addBikeMaster: "admin/admin/add/bikemaster",
  editBikeMaster: 'admin/admin/update/bikemaster',
  deleteBikeMaster: 'admin/admin/delete/bikemaster',
  getAllBikeMasteBrandId: 'admin/admin/get-all-bikemaster-brandid',
  getAllBikeFeatureMasterByAssignTo: 'admin/admin/get-all-bikefeaturemaster-by-assignto',
  ActiveInactiveBikeMaster: 'admin/admin/update/activeinactive/bikemaster',
  multipledeleteBikeMaster: 'admin/admin/multipledelete/bikemaster',


  //    Bike Varient
  getAllBikeVarient: "admin/admin/get-all-bikevarient",
  getAllBikeVarientActive: "admin/admin/get-all-bikevarient-active",
  addBikeVarient: "admin/admin/add/bikevarient",
  editBikeVarient: 'admin/admin/update/bikevarient',
  deleteBikeVarient: 'admin/admin/delete/bikevarient',
  ActiveInactiveBikeVarient: 'admin/admin/update/activeinactive/bikevarient',
  multipledeleteBikeVariant: 'admin/admin/multipledelete/bikevarient',

  //    Bike Feature
  getAllBikeFeature: "admin/admin/get-all-bikefeature",
  getAllBikeFeatureActive: "admin/admin/get-all-bikefeature-active",
  addBikeFeature: "admin/admin/add/bikefeature",
  editBikeFeature: 'admin/admin/update/bikefeature',
  ActiveInactiveBikeFeature: 'admin/admin/update/activeinactive/bikefeature',
  deleteBikeFeature: 'admin/admin/delete/bikefeature',


  //    Bike Gallery
  getAllBikeGallery: "admin/admin/get-all-bikegallery",
  getAllBikeGalleryActive: "admin/admin/get-all-bikegallery-active",
  addBikeGallery: "admin/admin/add/bikegallery",
  editBikeGallery: 'admin/admin/update/bikegallery',
  ActiveInactiveBikeGallery: 'admin/admin/update/activeinactive/bikegallery',
  deleteBikeGallery: 'admin/admin/delete/bikegallery',
  multipledeleteBikeGallery: 'admin/admin/multipledelete/bikegallery',

  //    Bike Body Type
  getAllBikeBodytypeMaster: "admin/admin/get-all-bikebodytype",
  getAllBikeBodytypeMasterActive: "admin/admin/get-all-bikebodytype-active",
  addBikeBodytypeMaster: "admin/admin/add/bikebodytype",
  editBikeBodytypeMaster: 'admin/admin/update/bikebodytype',
  ActiveInactiveBikeBodytypeMaster: 'admin/admin/update/activeinactive/bikebodytype',
  deleteBikeBodytypeMaster: 'admin/admin/delete/bikebodytype',

  //    Bike Priceing
  getAllBikePriceing: "admin/admin/get-all-bikepriceing",
  getAllBikePriceingActive: "admin/admin/get-all-bikepriceing-active",
  addBikePriceing: "admin/admin/add/bikepriceing",
  editBikePriceing: 'admin/admin/update/bikepriceing',
  ActiveInactiveBikePriceing: 'admin/admin/update/activeinactive/bikepriceing',
  deleteBikePriceing: 'admin/admin/delete/bikepriceing',
  multipledeleteBikePriceing: 'admin/admin/multipledelete/bikepriceing',
  getmultipleidsforeditBikePriceing: 'admin/admin/get-multipleidsforedit/bikepriceing',
  multipleeditBikePriceing: 'admin/admin/multipleupdate/bikepriceing',
  //    Bike Faq
  getAllBikeFaq: "admin/admin/get-all-bikefaq",
  getAllBikeFaqActive: "admin/admin/get-all-bikefaq-active",
  addBikeFaq: "admin/admin/add/bikefaq",
  editBikeFaq: 'admin/admin/update/bikefaq',
  ActiveInactiveBikeFaq: 'admin/admin/update/activeinactive/bikefaq',
  deleteBikeFaq: 'admin/admin/delete/bikefaq',
  multipledeleteBikeFaq: 'admin/admin/multipledelete/bikefaq',

  //    Bike InputType
  getAllBikeInputType: "admin/admin/get-all-bikeinputtype",
  getAllBikeInputTypeActive: "admin/admin/get-all-bikeinputtype-active",
  addBikeInputType: "admin/admin/add/bikeinputtype",
  editBikeInputType: 'admin/admin/update/bikeinputtype',
  ActiveInactiveBikeInputType: 'admin/admin/update/activeinactive/bikeinputtype',
  deleteBikeInputType: 'admin/admin/delete/bikeinputtype',

  //    Bike ImageType
  getAllBikeImageType: "admin/admin/get-all-bikeimagetype",
  getAllBikeImageTypeActive: "admin/admin/get-all-bikeimagetype-active",
  addBikeImageType: "admin/admin/add/bikeimagetype",
  editBikeImageType: 'admin/admin/update/bikeimagetype',
  ActiveInactiveBikeImageType: 'admin/admin/update/activeinactive/bikeimagetype',
  deleteBikeImageType: 'admin/admin/delete/bikeimagetype',



  // PopularCompareBike
  getAllPopularCompareBike: "admin/admin/get-all-popularcompareBike",
  getAllPopularCompareBikeActive: "admin/admin/get-all-popularcompareBike-active",
  addPopularCompareBike: "admin/admin/add/popularcompareBike",
  editPopularCompareBike: 'admin/admin/update/popularcompareBike',
  ActiveInactivePopularCompareBike: 'admin/admin/update/activeinactive/popularcompareBike',
  deletePopularCompareBike: 'admin/admin/delete/popularcompareBike',

  //    BikeBrandFaq
  getAllBikeBrandFaq: "admin/admin/get-all-bikebrandfaq",
  getAllBikeBrandFaqActive: "admin/admin/get-all-bikebrandfaq-active",
  addBikeBrandFaq: "admin/admin/add/bikebrandfaq",
  editBikeBrandFaq: 'admin/admin/update/bikebrandfaq',
  deleteBikeBrandFaq: 'admin/admin/delete/bikebrandfaq',
  ActiveInactiveBikeBrandFaq: 'admin/admin/update/activeinactive/bikebrandfaq ',
  multipledeleteBikebrandFaq: 'admin/admin/multipledelete/bikebrandfaq',

  //    Bike Assign Colour
  getAllBikeAssignColour: "admin/admin/get-all-bikeassigncolour",
  getAllBikeAssignColourActive: "admin/admin/get-all-bikeassigncolour-active",
  addBikeAssignColour: "admin/admin/add/bikeassigncolour",
  editBikeAssignColour: 'admin/admin/update/bikeassigncolour',
  deleteBikeAssignColour: 'admin/admin/delete/bikeassigncolour',
  ActiveInactiveBikeAssignColour: 'admin/admin/update/activeinactive/bikeassigncolour',
  multipledeleteBikeAssignColour: 'admin/admin/multipledelete/bikeassigncolour',

  //    Bike Tag
  getAllBikeTag: "admin/admin/get-all-biketag",
  getAllBikeTagActive: "admin/admin/get-all-biketag-active",
  addBikeTag: "admin/admin/add/biketag",
  editBikeTag: 'admin/admin/update/biketag',
  ActiveInactiveBikeTag: 'admin/admin/update/activeinactive/biketag',
  deleteBikeTag: 'admin/admin/delete/biketag',

 


}

export default apiEndPoints