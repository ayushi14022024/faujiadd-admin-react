import Sidebar from '../../common/Dashboard/Sidebar';
import DrawerHeader from '../../common/Dashboard/DrawerHeader';
import { Box } from '@mui/material';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Dashboard from '../Dashboard/Dashboard';
import Profile from '../Profile/profile';
import EditProfile from '../Profile/EditProfile';
import ChangePassword from '../ChangePassword/ChangePassword';
import Cities from '../Cities/City';
import PopularCity from '../Cities/PopularCity';
import States from '../States/State';
import FeatureMaster from '../FeatureMaster/FeatureMaster';
import FeatureCategoryMaster from '../FeatureCategoryMaster/FeatureCategoryMaster';
import VehicleBodytypeMaster from '../VehicleBodytypeMaster/VehicleBodytypeMaster';
import VehicleBrand from '../VehicleBrand/VehicleBrand';
import VehicleColour from '../VehicleColour/VehicleColour';
import VehicleMaster from '../VehicleMaster/VehicleMaster';
import VehicleVarient from '../VehicleVarient/VehicleVarient';
import VehicleTag from '../VehicleTag/VehicleTag'
import FuelType from '../FuelType/FuelType'
import SubVehicle from '../SubVehicle/SubVehicle'
import Transmission from '../Transmission/Transmission'
import VehicleFeature from '../VehicleFeature/VehicleFeature';
import VehicleGallery from '../VehicleGallery/VehicleGallery';
import VehiclePriceing from '../VehiclePriceing/VehiclePriceing';
import VehicleInputType from '../VehicleInputType/VehicleInputType';
import VehicleAssignColour from '../VehicleAssignColour/VehicleAssignColour';
import VehicleImageType from '../VehicleImageType/VehicleImageType';
import VehicleFaq from '../VehicleFaq/VehicleFaq';
import BrandFaq from '../BrandFaq/BrandFaq';
import Login from '../Login/Login';
import SendOtp from '../ForgetPassword/SendOtp';
import SubmitOtp from '../ForgetPassword/SubmitOtp';
import ForgetPassword from '../ForgetPassword/ResetPassword';
import VehicleSitting from '../VehicleSitting/VehicleSitting';
import UserCategory from '../UserCategory/UserCategory';
import UserService from '../UserService/UserService';
import UserPaylevel from '../UserPaylevel/UserPaylevel';
import PopularCompareCar from '../PopularCompareCar/PopularCompareCar';
import UserCombineCategory from '../UserCombineCategory/UserCombineCategory';
import Entitlement from '../Entitlement/Entitlement';
import OtherCharges from '../OtherCharges/OtherCharges';
import StateRTO from '../StateRTO/StateRTO';
import BhCalculator from '../BhCalculator/BhCalculator';
import InsuranceCity from '../InsuranceCity/InsuranceCity';
import IDVCalculator from '../IDVCalculator/IDVCalculator';
import ThirdPartyPremium from '../ThirdPartyPremium/ThirdPartyPremium';
import FirstPartyPremium from '../FirstPartyPremium/FirstPartyPremium';




// bike---------------------------------------------------------------------------------------------------------------------
import BikeFeatureCategoryMaster from '../Bike/BikeFeatureCategoryMaster/BikeFeatureCategoryMaster';
import BikeInputType from '../Bike/BikeInputType/BikeInputType';
import BikeBodytypeMaster from '../Bike/BikeBodytypeMaster/BikeBodytypeMaster';
import BikeFeatureMaster from '../Bike/BikeFeatureMaster/BikeFeatureMaster';
import BikeBrand from '../Bike/BikeBrand/BikeBrand';
import BikeMaster from '../Bike/BikeMaster/BikeMaster';
import BikeVarient from '../Bike/BikeVarient/BikeVarient';
import BikeFeature from '../Bike/BikeFeature/BikeFeature';
import BikePriceing from '../Bike/BikePriceing/BikePriceing';
import BikeImageType from '../Bike/BikeImageType/BikeImageType';
import BikeGallery from '../Bike/BikeGallery/BikeGallery';
import BikeColour from '../Bike/BikeColour/BikeColour';
import BikeAssignColour from '../Bike/BikeAssignColour/BikeAssignColour';
import BikeTag from '../Bike/BikeTag/BikeTag';
import PopularCompareBike from '../Bike/PopularCompareBike/PopularCompareBike';
import BikeFaq from '../Bike/BikeFaq/BikeFaq';
import BikeBrandFaq from '../Bike/BikeBrandFaq/BikeBrandFaq';

const DefaultComponent = () => {
  const isLoggedIn = JSON.parse(localStorage.getItem("admin_details"))?.authToken || '';

  return (
    <div style={{ display: "flex" }}>
      {isLoggedIn ? (
        <>
          <Sidebar />
          <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
            <DrawerHeader />
            <Routes>
              <Route path="/" element={<Navigate to="/admin" replace />} />

              <Route path="/admin" element={<Dashboard />} />


              <Route path="/admin/profile" element={<Profile />} />
              <Route path="/admin/editprofile" element={<EditProfile />} />
              <Route path="/admin/cities" element={<Cities />} />
              <Route path="/admin/popularcities" element={<PopularCity />} />
              <Route path="/admin/states" element={<States />} />
              <Route path="/admin/vehiclebrand" element={<VehicleBrand />} />
              <Route path="/admin/vehiclecolour" element={<VehicleColour />} />
              <Route path="/admin/vehiclemaster" element={<VehicleMaster />} />
              <Route path="/admin/vehiclevarient" element={<VehicleVarient />} />
              <Route path="/admin/vehiclegallery" element={<VehicleGallery />} />
              <Route path="/admin/othercharges" element={<OtherCharges />} />
              <Route path="/admin/vehiclepriceing" element={<VehiclePriceing />} />
              <Route path="/admin/vehicleinputtype" element={<VehicleInputType />} />
              <Route path="/admin/vehicleimagetype" element={<VehicleImageType />} />
              <Route path="/admin/vehiclefeature" element={<VehicleFeature />} />
              <Route path="/admin/vehicletag" element={<VehicleTag />} />
              <Route path="/admin/transmission" element={<Transmission />} />
              <Route path="/admin/popularcomparecar" element={<PopularCompareCar />} />
              <Route path="/admin/entitlement" element={<Entitlement />} />
              <Route path="/admin/fueltype" element={<FuelType />} />
              <Route path="/admin/subvehicle" element={<SubVehicle />} />
              <Route path="/admin/vehicleassigncolour" element={<VehicleAssignColour />} />
              <Route path="/admin/featuremaster" element={<FeatureMaster />} />
              <Route path="/admin/vehiclefaq" element={<VehicleFaq />} />
              <Route path="/admin/brandfaq" element={<BrandFaq />} />
              <Route path="/admin/featurecategorymaster" element={<FeatureCategoryMaster />} />
              <Route path="/admin/vehiclebodytype" element={<VehicleBodytypeMaster />} />
              <Route path="/admin/change-password" element={<ChangePassword />} />
              <Route path="/admin/vehiclesitting" element={<VehicleSitting />} />
              <Route path="/admin/userservice" element={<UserService />} />
              <Route path="/admin/usercategory" element={<UserCategory />} />
              <Route path="/admin/userpaylevel" element={<UserPaylevel />} />
              <Route path="/admin/stateRTO" element={<StateRTO />} />
                <Route path="/admin/bhCalculator" element={<BhCalculator />} />
              <Route path="/admin/usercombinecategory" element={<UserCombineCategory />} />
 <Route path="/admin/insurancecity" element={<InsuranceCity />} />
<Route path="/admin/idvcalculator" element={<IDVCalculator />} />
<Route path="/admin/thirdpartypremium" element={<ThirdPartyPremium />} />
<Route path="/admin/firstpartypremium" element={<FirstPartyPremium />} />


              {/* bike----------------------------------------------------------------------------------------------------------- */}
              <Route path="/admin/bikefeaturecategorymaster" element={<BikeFeatureCategoryMaster />} />
            <Route path="/admin/bikeinputtype" element={< BikeInputType />} />
           <Route path="/admin/bikefeaturemaster" element={< BikeFeatureMaster />} />
           <Route path="/admin/bikebodytypemaster" element={< BikeBodytypeMaster />} />
              <Route path="/admin/bikebrand" element={< BikeBrand />} />
     <Route path="/admin/bikemaster" element={< BikeMaster />} />
 <Route path="/admin/bikevarient" element={< BikeVarient />} />
 <Route path="/admin/bikefeature" element={< BikeFeature />} />
 <Route path="/admin/bikepriceing" element={< BikePriceing />} />
 <Route path="/admin/bikeimagetype" element={< BikeImageType />} />
 <Route path="/admin/bikegallery" element={< BikeGallery />} />
 <Route path="/admin/bikecolour" element={< BikeColour />} />
 <Route path="/admin/bikeassigncolour" element={< BikeAssignColour />} />
 <Route path="/admin/biketag" element={< BikeTag />} />
 <Route path="/admin/popularcomparebike" element={< PopularCompareBike />} />
 <Route path="/admin/bikefaq" element={< BikeFaq />} />
<Route path="/admin/bikebrandfaq" element={< BikeBrandFaq />} />



              <Route path="/admin/*" element={<Dashboard />} /> {/* Default route for /admin */}
            </Routes>
          </Box>
        </>
      ) : (
        <Box component="main" sx={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin/send-otp" element={<SendOtp />} />
            <Route path="/admin/submit-otp" element={<SubmitOtp />} />
            <Route path="/admin/forget-password" element={<ForgetPassword />} />
            <Route path="*" element={<Login />} /> {/* Redirect to login or a default route */}
          </Routes>
        </Box>
      )}
    </div>
  );
}

export default DefaultComponent;
