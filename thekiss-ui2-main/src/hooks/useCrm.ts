import axios from "axios";

function useCrm() {
  const addEmailToCrm = async (email: string, isHolder: boolean) => {
    try {
      const reqUrl =
        "https://prod-223.westeurope.logic.azure.com/workflows/207ab64f9e66434e84d938ba25a83f8a/triggers/manual/paths/invoke/NFTKontakt/WsGvb8,K.!Whx$-m~T+q?api-version=2016-06-01&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=n-bHTcI1X9cKUC6XPCbsVANVWsfLjFPYMEC3A6Cw9u8";
      const reqData = {
        emailaddress1: email,
        smp_nftcontacttype: isHolder ? 180620001 : 180620000,
      };
      const reqHeader = {
        headers: { "Content-Type": "application/json" },
      };
      await axios.post(reqUrl, reqData, reqHeader);
    } catch (error) {
      // console.log(error);
    }
  };

  return { addEmailToCrm };
}

export default useCrm;
