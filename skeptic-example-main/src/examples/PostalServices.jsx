import { useState, useEffect } from "react";
import { useSkeptic } from "@qomet/skeptic-connect";
import "./PostalServices.css";
import { Input } from "../components/Input";
import { Select } from "../components/Select";

const defaultInputs = {
    id: "",
    name: "",
    is_default: true,
    fields: {
      country_code: "AF",
      admin_area: "BDS",
      name_line: "",
      organization_name_line: "",
      sub_admin_area: "",
      locality: "",
      postal_code: "",
      thoroughfare: "",
      premise: "",
      sub_premise: ""
    }
};

export const PostalServices = () => {
  const [addingNewAddress, setAddingNewAddress] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const [ errorMsg, setErrorMsg ] = useState('');

  const [ addressFields, setAddressFields ] = useState(defaultInputs);

  const {
    initMetamask,
    initWalletConnect,
    wcLoginReqDue,
    isWalletConnected,
    addPostalAddress,
    updatePostalAddress,
    deletePostalAddress,
    readPostalAddresses,
  } = useSkeptic({
      onSuccess: (msg) => console.log(msg),
      onFail: (err) => {
        console.error(err);
        setErrorMsg(err);
      },
  });

  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    (async () => {
      const resp = await readPostalAddresses();
      setAddresses(resp);
      console.log({addresses: resp});
    })();
  }, []);

  const [countryCodes, setCountryCodes] = useState([]);
  useEffect(() => {
    (async () => {
      const resp = await fetch(`${window.SKEPTIC_CONNECT_SERVICES_BASE_URL}/postal/countries`);
      const json = await resp.json();
      setCountryCodes(json);
    })();
  }, []);
  const [stateCodes, setStateCodes] = useState([]);
  useEffect(() => {
    (async () => {
      const resp = await fetch(`${window.SKEPTIC_CONNECT_SERVICES_BASE_URL}/postal/states/${addressFields.fields.country_code}`);
      const json = await resp.json();
      setStateCodes(json);
    })();
  }, [addressFields.fields.country_code]);
  const [cityCodes, setCityCodes] = useState([]);
  useEffect(() => {
    (async () => {
      const resp = await fetch(`${window.SKEPTIC_CONNECT_SERVICES_BASE_URL}/postal/cities/${addressFields.fields.country_code}/${addressFields.fields.admin_area}`);
      const json = await resp.json();
      setCityCodes(json);
    })();
  }, [addressFields.fields.admin_area]);

  const addressFieldHandler= ({currentTarget}) => {
    console.log(currentTarget.name, currentTarget.value);
    setAddressFields(prev => ({...prev, fields: { ... prev.fields, [currentTarget.name]: currentTarget.value}}));
    console.log('just called setAddressFields');
  }


  const submitAddress = async () => {
    if (editingAddress !== null) {
      await updatePostalAddress({...addressFields, id: editingAddress});
    } else {
      await addPostalAddress(addressFields);
    }
    const resp = await readPostalAddresses();
    setAddresses(resp);
    setAddingNewAddress(false);
    setAddressFields(defaultInputs);
  }

  const deleteAddress = (id) => {
    return async () => {
      await deletePostalAddress(id);
      const resp = await readPostalAddresses();
      setAddresses(resp);
    };
  }
  const startEditingAddress = (id) => {
    setEditingAddress(id);
    const selectedAddress = addresses?.find((address => address.id === id));
    setAddressFields(selectedAddress);
    setAddingNewAddress(true);
  }

  return (
    <main style={{padding: "40px"}}>
      <h1>
        {wcLoginReqDue && wcLoginReqDue > Date.now()
            ? "You have to sign the message popped up in your wallet app..."
            : "Postal Services"}
      </h1>

      {!isWalletConnected
        ?  (
          <>
            <ul>
              <li>
                <button onClick={async () => {
                  await initMetamask();
                }}>with Metamask</button>
              </li>
              <br />
              <li>
                <button onClick={async () => {
                  await initWalletConnect();
                }}>with WalletConnect</button>
              </li>
              {errorMsg.length > 0 && (<span style={{ color: 'red' }}>{errorMsg}</span>)}
            </ul>
          </>
        ) : (
          <>
            { addingNewAddress && (
              <>
              <div className="row">
              <div className="four columns">
                <Input dark type="text" value={addressFields?.name} placeholder="Name this address" name="name" onChange={({currentTarget: { value }}) => setAddressFields((prev)=> ({...prev, name: value}))} />
              </div>
              <div className="four columns">
                <Input dark type="text" value={addressFields.fields?.organization_name_line} name="organization_name_line" onChange={addressFieldHandler} placeholder="Organizanion name"/>
              </div>
            </div>
            <br />
            <div className="row">
              <div className="four columns">
                <Input dark type="text" placeholder="Full recipient name" value={addressFields.fields?.name_line} name="name_line" onChange={addressFieldHandler} />
              </div>
              <div className="four columns">
                <Input dark type="text" placeholder="Street address" value={addressFields.fields?.thoroughfare} name="thoroughfare" onChange={addressFieldHandler} />
              </div>
              <div className="four columns">
                <Input dark type="text" placeholder="Apartment, box number..." value={addressFields.fields?.premise} name="premise" onChange={addressFieldHandler} />
              </div>
            </div>
            <br />
            <div className="row">
              <div className="four columns">
                <Select placeholder="Country" onChange={addressFieldHandler} value={addressFields.fields?.country_code} name="country_code">
                  { countryCodes.map(({name, isoCode }) => <option key={isoCode} value={isoCode}>{name}</option>)}
                </Select>
              </div>
              <div className="four columns">
                <Select placeholder="State" onChange={addressFieldHandler} value={addressFields.fields?.admin_area} name="admin_area">
                  { stateCodes.map(({name, isoCode }) => <option value={isoCode} key={isoCode}>{name}</option>)}
                </Select>
              </div>
              <div className="four columns">
                <Select placeholder="City" onChange={addressFieldHandler} value={addressFields.fields?.locality} name="locality">
                  { cityCodes.map(({name, isoCode }) => <option value={isoCode} key={isoCode}>{name}</option>)}
                </Select>
              </div>
            </div>
            <br />
            <div className="row">
              <div className="three columns"><Input dark type="text" value={addressFields.fields?.postal_code} name="postal_code" onChange={addressFieldHandler} placeholder="postal code" /></div>
            </div>
            <br />
            <button onClick={submitAddress} className="btn-secondary">Save</button>
           </>)}
            <br/>
            <br/>
            <button className="button-primary" onClick={() => setAddingNewAddress(true)}>Add+</button>
            <br/>
            <br/>
            {addresses?.map(({name, id, fields: {premise, thoroughfare, postal_code, locality, admin_area, country_code}}) => (
              <div className="address">
                <div className="address-section">
                  <b>Address Name:</b> {name}
                </div>
                <div className="address-section">
                  <b>Apartment:</b> {premise}
                </div>
                <div className="address-section">
                  <b>Street:</b> {thoroughfare}
                </div>
                <div className="address-section">
                  <b>Postal Code:</b> {postal_code}
                </div>
                <div className="address-section">
                  <b>City:</b> {locality}
                </div>
                <div className="address-section">
                  <b>State:</b> {admin_area}
                </div>
                <div className="address-section">
                  <b>Country:</b> {country_code}
                </div>
                <div className="right-panel">
                  <button onClick={deleteAddress(id)} className="icon-btn color-red">&#x2718;</button>
                  <button onClick={() => startEditingAddress(id)} className="icon-btn">&#9998;</button>
                </div>
              </div>
            ))}
          </>
        )
      }
    </main>
  );
}

