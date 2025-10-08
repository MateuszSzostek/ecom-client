"use client";

import React, { useEffect, useState, useRef } from "react";
import { User, MapPin, Package, Settings } from "lucide-react";
import Button, {
  ButtonSizeEnum,
  ButtorStyleEnum,
} from "@/components/Button/Button";
import {
  useGetPersonalDataQuery,
  useAddAddressMutation,
  useRemoveAddressMutation,
  useUpdateAddressMutation,
  useUpdateBasicPersonalDataMutation,
} from "@/client-api/clientApiSlice";
import {
  UpdateBasicPersonalDataRequest,
  UserAddress,
} from "@/client-api/clientApiTypes";
import Modal from "@/components/Modal/Modal";

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState<
    "basic" | "addresses" | "orders" | "advanced"
  >("basic");

  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    null
  );
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isRemoveAddressModalOpen, setIsRemoveAddressModalOpen] =
    useState(false);

  const [address, setAddress] = useState<UserAddress>({
    id: undefined,
    street: "",
    number: "",
    city: "",
    postalCode: "",
    post: "",
    commune: "",
    district: "",
    voivodeship: "",
    type: "SHIPPING",
    country: "pl",
  });

  const [basicPersonalData, setBasicPersonalData] =
    useState<UpdateBasicPersonalDataRequest>({
      firstName: "",
      lastName: "",
      phoneNumber: "",
    });

  const handleChangeAddressField = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChangeBasicPersonalDataField = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setBasicPersonalData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const [triggerAddAddress, addAddressResult] = useAddAddressMutation();
  const [triggerUpdateAddress, updateAddressResult] =
    useUpdateAddressMutation();
  const [triggerRemoveAddress, removeAddressResult] =
    useRemoveAddressMutation();
  const [triggerUpdateBasicPersonalData, updateBasicPersonalDataResult] =
    useUpdateBasicPersonalDataMutation();

  const handleAddAddress = async (data: UserAddress) => {
    const result = await triggerAddAddress(data);

    if ("data" in result) {
      handleCloseAddressModal();
    }
  };

  const handleUpdateAddress = async (data: UserAddress) => {
    const result = await triggerUpdateAddress(data);

    if ("data" in result) {
      handleCloseAddressModal();
    }
  };

  const handleRemoveAddress = async (id: number) => {
    console.warn(id);
    const result = await triggerRemoveAddress(id);

    if ("data" in result) {
      handleCloseRemoveAddressModal();
    }
  };

  const handleOpenAddressModal = (address?: UserAddress | null) => {
    setIsAddressModalOpen(true);
    if (address) {
      setSelectedAddressId(address?.id as number);
      setAddress(address);
    }
  };

  const handleOpenRemoveAddressModal = (id: number) => {
    setIsRemoveAddressModalOpen(true);
    setSelectedAddressId(id);
  };

  const handleCloseAddressModal = () => {
    setIsAddressModalOpen(false);
    setSelectedAddressId(null);
    setAddress({
      street: "",
      number: "",
      postalCode: "",
      post: "",
      city: "",
      commune: "",
      district: "",
      voivodeship: "",
      type: "SHIPPING",
      country: "pl",
    });
  };

  const handleCloseRemoveAddressModal = () => {
    setIsRemoveAddressModalOpen(false);
    setSelectedAddressId(null);
  };

  const handleSaveBasicPersonalData = async () => {
    const result = await triggerUpdateBasicPersonalData(basicPersonalData);

    if ("data" in result) {
      handleCloseAddressModal();
    }
  };

  const tabs = [
    { id: "basic", label: "Podstawowe dane", icon: User },
    { id: "addresses", label: "Adresy", icon: MapPin },
    { id: "orders", label: "Historia zamówień", icon: Package },
    { id: "advanced", label: "Zaawansowane", icon: Settings },
  ] as const;

  const {
    data: personalData,
    isLoading: isLoadingPersonalData,
    isFetching: isFetchingPersonalData,
  } = useGetPersonalDataQuery({});

  useEffect(() => {
    if (!isFetchingPersonalData && personalData) {
      setBasicPersonalData({
        firstName: personalData?.firstName,
        lastName: personalData?.lastName,
        phoneNumber: personalData?.phoneNumber,
      });
    }
  }, [isFetchingPersonalData, activeTab]);

  return (
    <>
      <div className="max-w-6xl mx-auto p-6 rounded-sm shadow border border-gray-100 mt-6 bg-white">
        {/* <div className="max-w-[1740px] mx-auto p-6 shadow border border-gray-100 mt-6 bg-white"> */}
        {/* Zakładki */}
        <div className="flex border-b border-gray-200 mb-6r">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors  cursor-pointer ${
                activeTab === id
                  ? "border-gold"
                  : "border-transparent text-gray-600 hover:text-gray-800"
              }`}
            >
              <Icon size={16} />
              {label}
            </button>
          ))}
        </div>

        {/* Treść zakładek */}
        <div className="mt-4">
          {activeTab === "basic" && (
            <div className="space-y-4 text-sm text-gray-700">
              <h2 className="font-semibold text-lg">Podstawowe dane</h2>

              <div>
                <label className="block mb-1 font-medium">
                  Twoj adres email to: jan.kowalski@email.com
                </label>
              </div>

              <form className="space-y-3">
                <div>
                  <label className="block mb-1 font-medium">Imię</label>
                  <input
                    name="firstName"
                    value={basicPersonalData.firstName}
                    onChange={handleChangeBasicPersonalDataField}
                    type="text"
                    className="w-full border border-gray-300 rounded-sm px-3 py-2"
                    placeholder="Jan"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">Nazwisko</label>
                  <input
                    name="lastName"
                    value={basicPersonalData.lastName}
                    onChange={handleChangeBasicPersonalDataField}
                    type="text"
                    className="w-full border border-gray-300 rounded-sm px-3 py-2"
                    placeholder="Kowalski"
                  />
                </div>
                <div>
                  <label className="block mb-1 font-medium">
                    Numer telefonu
                  </label>
                  <input
                    name="phoneNumber"
                    value={basicPersonalData.phoneNumber}
                    onChange={handleChangeBasicPersonalDataField}
                    type="phone"
                    className="w-full border border-gray-300 rounded-sm px-3 py-2"
                    placeholder="+48 123 456 789"
                  />
                </div>
                <Button type="button" onClick={handleSaveBasicPersonalData}>
                  Zapisz zmiany
                </Button>
              </form>
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="space-y-4 text-sm text-gray-700">
              <h2 className="font-semibold text-lg">Adresy</h2>
              {personalData?.addresses?.length === 0 && (
                <p className="font-medium">
                  Nie posiadasz jeszcze zapisanego addresu dostawy
                </p>
              )}
              {personalData?.addresses?.map((el) => (
                <div
                  key={el?.id}
                  className="border border-gray-300 rounded-sm p-4"
                >
                  <div>
                    <p className="font-medium">{el?.type}</p>
                    <p>
                      ul. {el?.street} {el?.number}
                    </p>
                    <p>
                      {el?.postalCode} {el?.post}
                    </p>
                    <p>
                      {el?.city}, gmina {el?.commune}, powiat {el?.district}
                    </p>
                    <p>Województwo: {el?.voivodeship}</p>
                    <p>Państwo: {el?.country}</p>
                  </div>
                  <div className="mt-2 flex flex-row gap-2">
                    <Button
                      size={ButtonSizeEnum.SMALL}
                      variant={ButtorStyleEnum.SECONDARY}
                      onClick={() => handleOpenAddressModal(el)}
                    >
                      Edytuj
                    </Button>
                    <Button
                      size={ButtonSizeEnum.SMALL}
                      variant={ButtorStyleEnum.DANGER}
                      onClick={() => handleOpenRemoveAddressModal(el?.id)}
                    >
                      Usuń
                    </Button>
                  </div>
                </div>
              ))}

              <Button onClick={() => handleOpenAddressModal(null)}>
                Dodaj nowy adres
              </Button>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="space-y-4 text-sm text-gray-700">
              <h2 className="font-semibold text-lg">Historia zamówień</h2>
              <div className="border border-gray-300 rounded-sm p-4">
                <p className="font-medium">Zamówienie #12345</p>
                <p>Data: 12.09.2025</p>
                <p>Status: Wysłane</p>
              </div>
              <div className="border border-gray-300 rounded-sm p-4">
                <p className="font-medium">Zamówienie #12312</p>
                <p>Data: 01.08.2025</p>
                <p>Status: Dostarczone</p>
              </div>
            </div>
          )}

          {activeTab === "advanced" && (
            <div className="space-y-4 text-sm text-gray-700">
              <h2 className="font-semibold text-lg">Zaawansowane</h2>
              <Button variant={ButtorStyleEnum.DANGER}>Usun konto</Button>
            </div>
          )}
        </div>
      </div>
      <Modal
        isOpen={isAddressModalOpen}
        onClose={handleCloseAddressModal}
        title="Dodaj adres"
        size="md"
        footer={
          <>
            <Button
              variant={ButtorStyleEnum.SECONDARY}
              onClick={handleCloseAddressModal}
            >
              Anuluj
            </Button>
            <Button
              onClick={
                selectedAddressId
                  ? () => handleUpdateAddress(address)
                  : () => handleAddAddress(address)
              }
            >
              Zapisz
            </Button>
          </>
        }
      >
        <form className="grid grid-cols-2 gap-4">
          {/* Ulica + numer */}
          <div className="col-span-1">
            <label className="block mb-1 font-medium">Ulica</label>
            <input
              type="text"
              name="street"
              value={address.street}
              onChange={handleChangeAddressField}
              className="w-full border border-gray-300 rounded-sm px-3 py-2"
              placeholder="np. Długa"
            />
          </div>
          <div className="col-span-1">
            <label className="block mb-1 font-medium">Nr domu/lokalu</label>
            <input
              type="text"
              name="number"
              value={address.number}
              onChange={handleChangeAddressField}
              className="w-full border border-gray-300 rounded-sm px-3 py-2"
              placeholder="np. 12"
            />
          </div>

          {/* Kod pocztowy + poczta */}
          <div className="col-span-1">
            <label className="block mb-1 font-medium">Kod pocztowy</label>
            <input
              type="text"
              name="postalCode"
              value={address.postalCode}
              onChange={handleChangeAddressField}
              className="w-full border border-gray-300 rounded-sm px-3 py-2"
              placeholder="np. 09-300"
            />
          </div>
          <div className="col-span-1">
            <label className="block mb-1 font-medium">Poczta</label>
            <input
              type="text"
              name="post"
              value={address.post}
              onChange={handleChangeAddressField}
              className="w-full border border-gray-300 rounded-sm px-3 py-2"
              placeholder="np. Płock 1"
            />
          </div>

          {/* Miasto (pełna szerokość) */}
          <div className="col-span-2">
            <label className="block mb-1 font-medium">Miasto</label>
            <input
              type="text"
              name="city"
              value={address.city}
              onChange={handleChangeAddressField}
              className="w-full border border-gray-300 rounded-sm px-3 py-2"
              placeholder="np. Warszawa"
            />
          </div>

          {/* Gmina + powiat */}
          <div className="col-span-1">
            <label className="block mb-1 font-medium">Gmina</label>
            <input
              type="text"
              name="commune"
              value={address.commune}
              onChange={handleChangeAddressField}
              className="w-full border border-gray-300 rounded-sm px-3 py-2"
              placeholder="np. Radzanowo"
            />
          </div>
          <div className="col-span-1">
            <label className="block mb-1 font-medium">Powiat</label>
            <input
              type="text"
              name="district"
              value={address.district}
              onChange={handleChangeAddressField}
              className="w-full border border-gray-300 rounded-sm px-3 py-2"
              placeholder="np. Płocki"
            />
          </div>

          {/* Województwo (pełna szerokość) */}
          <div className="col-span-2">
            <label className="block mb-1 font-medium">Województwo</label>
            <input
              type="text"
              name="voivodeship"
              value={address.voivodeship}
              onChange={handleChangeAddressField}
              className="w-full border border-gray-300 rounded-sm px-3 py-2"
              placeholder="np. Mazowieckie"
            />
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isRemoveAddressModalOpen}
        onClose={handleCloseRemoveAddressModal}
        title="Usun adres"
        size="md"
        footer={
          <>
            <Button
              variant={ButtorStyleEnum.SECONDARY}
              onClick={handleCloseRemoveAddressModal}
            >
              Anuluj
            </Button>
            <Button onClick={() => handleRemoveAddress(selectedAddressId)}>
              Usun
            </Button>
          </>
        }
      >
        <form className="space-y-3">
          <p>Czy na paewno chesz usunac wybrany adres?</p>
        </form>
      </Modal>
    </>
  );
}
