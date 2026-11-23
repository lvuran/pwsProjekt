import AcceptedRequestsPage from "../acceptedRequestsPage/AcceptedRequestsPage";
import Header from "../header/Header";
import IncomingRequestsPage from "../incomingRequestsPage/IncomingRequestsPage";


function OrganizationHomePage(){
    return(
        <>
        <Header />

        <IncomingRequestsPage />

        <AcceptedRequestsPage />
        </>
    )
}

export default OrganizationHomePage;