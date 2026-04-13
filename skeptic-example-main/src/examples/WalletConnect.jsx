import { useState, useEffect } from "react";
import { useSkeptic } from "@qomet/skeptic-connect";

export const WalletConnect = () => {

  const [ errorMsg, setErrorMsg ] = useState('');

  const {
    token,
    logout,
    account,
    refreshIdentity,
    isRefreshingIdentity,
    updateIdentity,
    deleteIdentityFields,
    isUpdatingIdentity,
    readBalances,
    isReadingBalances,
    initMetamask,
    isWalletConnected,
    wcLoginReqDue,
    initWalletConnect,
    sendEmailVerificationCode,
    isSendingEmailVerificationCode,
    verifyEmailVerificationCode,
    isVerifyingEmailVerificationCode,
    signMessage,
    setSignMessage,
    infuraId,
    rpcURL,
    network,
    networkInfo,
    library,
    provider,
  } = useSkeptic({
      onSuccess: (msg) => console.log(msg),
      onFail: (err) => {
        console.error(err);
        setErrorMsg(err);
      },
  });

  useEffect(() => {
    console.log('library is set');
    console.log(library);
  }, [library]);

  useEffect(() => {
    console.log('provider is set');
    console.log(provider);
  }, [provider]);

  const [ username, setUsername ] = useState(null);
  const [ title, setTitle ] = useState(null);
  const [ firstName, setFirstName ] = useState(null);
  const [ middleName, setMiddleName ] = useState(null);
  const [ lastName, setLastName ] = useState(null);
  const [ phone, setPhone ] = useState(null);
  const [ email, setEmail ] = useState(null);
  const [ emailVerified, setEmailVerified ] = useState(null);
  const [ allowEmailMatketing, setAllowEmailMarketing ] = useState(false);
  const [ emailVerificationCode, setEmailVerificationCode ] = useState(null);
  const [ referralCode, setReferralCode ] = useState(null);
  const [ balances, setBalances ] = useState('');
  const [ fieldsToDelete, setFieldsToDelete ] = useState('');

  // TODO(kam): Needs to be called two times till we get the identity refreshed
  const myRefreshIdentity = async() => {
    const identity = await refreshIdentity();
    setUsername(identity?.username);
    setTitle(identity?.title);
    setFirstName(identity?.first_name);
    setMiddleName(identity?.middle_name);
    setLastName(identity?.last_name);
    setPhone(identity?.phone);
    setEmail(identity?.email);
    setEmailVerified(identity?.email_verified);
    setAllowEmailMarketing(identity?.project_settings?.email_marketing_allowed === 'true');
    setReferralCode(identity?.project_settings?.referral_code);
  }

  return (
    <main style={{padding: "40px"}}>
      <h1>
        {wcLoginReqDue && wcLoginReqDue > Date.now()
            ? "You have to sign the message popped up in your wallet app..."
            : "Connect Wallet"}
      </h1>

      <h5>Network: {network}</h5>
      <h5>Network.chain: {networkInfo.chain}</h5>
      <h5>Network.name: {networkInfo.name}</h5>
      <h5>Network.hex: {networkInfo.hex}</h5>
      <h5>Network.num: {networkInfo.num}</h5>
      <h5>Infura Id: {infuraId}</h5>
      <h5>RPC URL: {rpcURL}</h5>
      Sign Message:
      <input
        style={{ width: 700, marginLeft: 10 }}
        type="text"
        value={signMessage}
        onChange={(e) => setSignMessage(e.target.value)}
      /><br /><br />

      {!isWalletConnected
        ?  (
          <>
            <ul>
              <li>
                <button onClick={async () => {
                  await initMetamask();
                  await myRefreshIdentity();
                }}>with Metamask</button>
              </li>
              <br />
              <li>
                <button onClick={async () => {
                  await initWalletConnect();
                  await myRefreshIdentity();
                }}>with WalletConnect</button>
              </li>
              {errorMsg.length > 0 && (<span style={{ color: 'red' }}>{errorMsg}</span>)}
            </ul>
          </>
        ) : (
          <>
            <>
              <hr />
              <h5>Wallet Address: {account}</h5>
              <h5>Skeptic Token: {token}</h5>
              <button onClick={logout}>Logout</button>
              <hr />
            </>

            <>
              <button onClick={myRefreshIdentity}>Refresh Identity</button><br />
              <br />
              <p>
              Refreshing Identity: {isRefreshingIdentity ? "TRUE" : "FALSE"}
              </p>
              <br />
              Referral Code: {referralCode}<br /><br />
              <br />
              Username: <input type="text" value={username ? username : ''} onChange={(e) => setUsername(e.target.value)} /><br /><br />
              Title: <input type="text" value={title ? title : ''} onChange={(e) => setTitle(e.target.value)} /><br /><br />
              First Name: <input type="text" value={firstName ? firstName : ''} onChange={(e) => setFirstName(e.target.value)} /><br /><br />
              Middle Name: <input type="text" value={middleName ? middleName : ''} onChange={(e) => setMiddleName(e.target.value)} /><br /><br />
              Last Name: <input type="text" value={lastName ? lastName : ''} onChange={(e) => setLastName(e.target.value)} /><br /><br />
              Phone: <input type="text" value={phone ? phone : ''} onChange={(e) => setPhone(e.target.value)} /><br /><br />
              Email: <input type="text" value={email ? email : ''} onChange={(e) => setEmail(e.target.value)} /><br /><br />
              Email Verified: {JSON.stringify(emailVerified)}<br /><br />
              <input type="checkbox" checked={allowEmailMatketing ? true : false} onChange={(e) => setAllowEmailMarketing(e.target.checked)} />Allow Email Marketing<br />
              <br />
              <button onClick={async () => {
                await updateIdentity({
                  username,
                  email,
                  phone,
                  title,
                  first_name: firstName,
                  middle_name: middleName,
                  last_name: lastName,
                  project_settings: {
                    email_marketing_allowed: allowEmailMatketing ? 'true' : ' false',
                  },
                });
              }}>Update Identity</button>
              <br /><br />
              Fields to delete: <input type="text" value={fieldsToDelete ? fieldsToDelete : ''} onChange={(e) => setFieldsToDelete(e.target.value)} /><br /><br />
              <button onClick={async () => {
                await deleteIdentityFields(fieldsToDelete.split(',').map((s) => s.trim()));
              }}>Delete Identity Fields</button>
              <p>
              Updating Identity: {isUpdatingIdentity ? "TRUE" : "FALSE"}
              </p>
              <hr />
            </>

            <button onClick={async () => {
              const balances = await readBalances({
                erc20Contracts: [
                  '0x289950c04e2A8B95139e40976a915dB57aA7B7d6',
                  '0x71400751Aa4505E4A891f27d87E8f2489DC048A9',
                  '0x04f52B47C09b3BF029812866b851F1D162671D7C',
                ],
                nftContracts: [
                  '0x54442d0a5849ac1cfedd78f892154328f2c5b238', // TheKiss Mainnet
                  '0x88B48F654c30e99bc2e4A1559b4Dcf1aD93FA656',
                  '0xd9d1c68e62e841089fdfc39276ba7bdd5c63d79c',
                  '0x2953399124F0cBB46d2CbACD8A89cF0599974963', // it has nft on mumbai
                ],
                chainNetworks: [
                    {
                        chain: 'ethereum',
                        network: 'mainnet'
                    },
                    {
                        chain: 'ethereum',
                        network: 'rinkeby'
                    },
                    {
                        chain: 'polygon',
                        network: 'mainnet'
                    },
                    {
                        chain: 'polygon',
                        network: 'mumbai'
                    }
                ]
              });
              setBalances(JSON.stringify(balances, null, 4));
            }}>Refresh Balances</button>
            <br />
            <p>
            Reading Balances: {isReadingBalances ? "TRUE" : "FALSE"}
            <br />
            <textarea value={balances} />
            </p>
            <hr />
            <button onClick={sendEmailVerificationCode}>Send Email Verification Code</button><br /><br />
            <p>
            Sending: {isSendingEmailVerificationCode ? "TRUE" : "FALSE"}
            </p>
            Verification Code: <input type="text" onChange={(e) => setEmailVerificationCode(e.target.value)} /><br /><br />
            <button onClick={async () => {
              await verifyEmailVerificationCode({
                code: emailVerificationCode,
                isEmailMarketingAllowed: allowEmailMatketing,
              });
              await myRefreshIdentity();
            }}>Verify Email Verification Code</button>
            <p>
            Verifying: {isVerifyingEmailVerificationCode ? "TRUE" : "FALSE"}
            </p>
          </>
        )
      }
    </main>
  );
}
