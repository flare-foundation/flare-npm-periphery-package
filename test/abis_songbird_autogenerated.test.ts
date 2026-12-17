// This file was generated automatically. Do not edit manually.

import { songbird } from "../index";
import { nameToAbi, interfaceToAbi } from "../index";

describe("Testing songbird ABIs", () => {
    test("Interface ABIs exist for all contracts", () => {
        expect(songbird.interfaceAbis.AgentInfo).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.AgentSettings).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.AggregatorV3Interface).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.AssetManagerSettings).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.AvailableAgentInfo).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.CollateralReservationInfo).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.CollateralType).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ContractRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.EmergencyPause).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.FtsoV2Interface).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAddressUpdatable).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAddressValidator).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAddressValidity).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAddressValidityVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAgentAlwaysAllowedMinters).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAgentOwnerRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAgentPing).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAgentVaultsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAssetManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAssetManagerAgents).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAssetManagerController).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAssetManagerEvents).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAssetManagerInfo).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAssetManagerLiquidation).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAssetManagerMinting).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IAssetManagerRedemption).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IBalanceDecreasingTransaction).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IBalanceDecreasingTransactionVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IBridgeRoutesFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IBridgingSubaccount).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ICChainStake).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ICChainVotePower).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IClaimSetupManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ICollateralizable).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IComposeReceiverAccountBase).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IComposeTransportFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IConfirmedBlockHeightExists).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IConfirmedBlockHeightExistsVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IControlledAccount).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ICoreVaultClient).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ICoreVaultClientSettings).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ICoreVaultManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IDelegationAccount).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IDiamond).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IDiamondCut).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IDiamondGovernance).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IDiamondLoupe).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IDirectMinting).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IDirectMintingSettings).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IERC165).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IERC173).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IEVMTransaction).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IEVMTransactionVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IEntityManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IExecutorsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IExtensionGovernance).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IExtensionManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IExternalAddresses).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IExternalNetwork).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFAsset).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFAssetRedeemComposer).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFAssetRedeemerAccount).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFastUpdateIncentiveManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFastUpdater).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFastUpdatesConfiguration).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFdc2Hub).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFdc2InflationConfigurations).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFdc2RequestFeeConfigurations).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFdc2RewardOffersManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFdc2Verification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFdcHub).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFdcInflationConfigurations).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFdcRequestFeeConfigurations).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFdcVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFeeCalculator).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareAssetRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareContractRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareDaemonize).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareGovernance).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareSystemsCalculator).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareSystemsManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareTeeManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareTeeManagerAdmin).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareTeeManagerMachines).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareTeeManagerOperations).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareTeeManagerWalletKeys).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFlareTeeManagerWallets).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IForbiddenAddressList).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtso).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoFeedDecimals).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoFeedIdConverter).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoFeedPublisher).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoGenesis).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoInflationConfigurations).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoManagerGenesis).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoRegistryGenesis).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoRewardManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IFtsoRewardOffersManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IGenericRewardManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IGovernanceSettings).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IGovernanceVotePower).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IGovernor).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIAddressUpdatable).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIAddressUpdater).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIClaimSetupManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IICleanable).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IICleanupBlockNumberManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IICustomFeed).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIERC20WithMetadata).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIEntityManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFastUpdaterView).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFlareAssetRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFlareAssetRegistryProvider).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFlareGovernance).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFlareSystemsCalculator).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFlareSystemsManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFtso).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFtsoFeedPublisher).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFtsoManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFtsoManagerProxy).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFtsoManagerV1).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFtsoRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFtsoRegistryV1).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIFtsoRewardManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIGovernanceVotePower).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIGovernorProposer).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIInflationAllocation).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIInflationReceiver).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIInflationReceiverV1).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIInflationV1).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IINodePossessionVerifier).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIPollingFoundation).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIPollingManagementGroup).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIPreInflationCalculation).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIPriceSubmitter).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIPublicKeyVerifier).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIRandomProvider).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIRelay).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIRewardEpochSwitchoverTrigger).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIRewardManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IISubmission).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IISupply).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IITokenPool).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIVPContract).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIVPToken).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIVoterRegistrationTrigger).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIVoterRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIVoterWhitelister).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IIncreaseManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IInflationGenesis).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IInstructionFeesFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IInstructions).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IInstructionsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ILoanSubaccount).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IMachineEmergencyPause).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IMachineManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IMachinePathManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IMasterAccountController).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IMemoInstructionsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IMintingTagManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IMorpho).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IMorphoLoanMarketsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IMorphoLoanSubaccountRemote).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IOperationFees).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IOwnableWithTimelock).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IOwnerAllowlist).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPMWFeeProof).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPMWMultisigAccountConfigured).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPMWMultisigUtxoConfigured).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPMWPaymentStatus).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPauseFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPayment).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPaymentProofsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPaymentVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPersonalAccount).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPersonalAccountBase).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPersonalAccountRemote).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPersonalAccountsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPollingFtso).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPollingManagementGroup).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IPriceSubmitter).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IRNat).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IRNatAccount).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IRandomProvider).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IReaderFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IRedeemExtended).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IRedeemExtendedSettings).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IRedeemingSubaccount).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IRedemptionTimeExtension).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IReferencedPaymentNonexistence).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IReferencedPaymentNonexistenceVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IRelay).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IRewardManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ISafeMinimal).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ISubaccount).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ISubaccountsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ISubmission).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeeAvailabilityCheck).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeeCommonErrors).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeeExtensionStateVerifier).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeePayments).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeePaymentsBase).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeePaymentsConfigVerifier).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeePaymentsFeeScheduleManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeePaymentsModel).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeePaymentsRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeePaymentsUtxo).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITeeRewardOffersManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITimelockFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITypeTemplate).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ITypeTemplateVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IUpdateValidators).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IVPContractEvents).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IVPToken).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IValidatorRewardOffersManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IVaultsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IVoterPreRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IVoterRegistry).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IVoterWhitelister).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IVrf).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IVrfVerifier).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IWNat).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IWNatDelegationFee).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IWalletBackupManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IWalletKeyManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IWalletManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IWalletProjectManager).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IWalletProjectPause).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IWeb2Json).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IWeb2JsonVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IXRPPayment).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IXRPPaymentNonexistence).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IXRPPaymentNonexistenceVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IXRPPaymentVerification).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.IXrplProviderWalletsFacet).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.ProtocolsV2Interface).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.RandomNumberV2Interface).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.RedemptionRequestInfo).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.RedemptionTicketInfo).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.RewardsV2Interface).toEqual(expect.any(Array));
        expect(songbird.interfaceAbis.TestFtsoV2Interface).toEqual(expect.any(Array));
    });

    test("Contract names are set for all products", () => {
        expect(songbird.products.AssetManagerController.name).toEqual("AssetManagerController");
        expect(songbird.products.AssetManagerFXRP.name).toEqual("AssetManagerFXRP");
        expect(songbird.products.ClaimSetupManager.name).toEqual("ClaimSetupManager");
        expect(songbird.products.EntityManager.name).toEqual("EntityManager");
        expect(songbird.products.FastUpdateIncentiveManager.name).toEqual("FastUpdateIncentiveManager");
        expect(songbird.products.FastUpdater.name).toEqual("FastUpdater");
        expect(songbird.products.FastUpdatesConfiguration.name).toEqual("FastUpdatesConfiguration");
        expect(songbird.products.FdcHub.name).toEqual("FdcHub");
        expect(songbird.products.FdcRequestFeeConfigurations.name).toEqual("FdcRequestFeeConfigurations");
        expect(songbird.products.FdcVerification.name).toEqual("FdcVerification");
        expect(songbird.products.FeeCalculator.name).toEqual("FeeCalculator");
        expect(songbird.products.FlareAssetRegistry.name).toEqual("FlareAssetRegistry");
        expect(songbird.products.FlareContractRegistry.name).toEqual("FlareContractRegistry");
        expect(songbird.products.FlareSystemsCalculator.name).toEqual("FlareSystemsCalculator");
        expect(songbird.products.FlareSystemsManager.name).toEqual("FlareSystemsManager");
        expect(songbird.products.FtsoFeedDecimals.name).toEqual("FtsoFeedDecimals");
        expect(songbird.products.FtsoFeedIdConverter.name).toEqual("FtsoFeedIdConverter");
        expect(songbird.products.FtsoFeedPublisher.name).toEqual("FtsoFeedPublisher");
        expect(songbird.products.FtsoInflationConfigurations.name).toEqual("FtsoInflationConfigurations");
        expect(songbird.products.FtsoManager.name).toEqual("FtsoManager");
        expect(songbird.products.FtsoRegistry.name).toEqual("FtsoRegistry");
        expect(songbird.products.FtsoRewardManager.name).toEqual("FtsoRewardManager");
        expect(songbird.products.FtsoRewardOffersManager.name).toEqual("FtsoRewardOffersManager");
        expect(songbird.products.FtsoV2.name).toEqual("FtsoV2");
        expect(songbird.products.GovernanceSettings.name).toEqual("GovernanceSettings");
        expect(songbird.products.GovernanceVotePower.name).toEqual("GovernanceVotePower");
        expect(songbird.products.PriceSubmitter.name).toEqual("PriceSubmitter");
        expect(songbird.products.ProtocolsV2.name).toEqual("ProtocolsV2");
        expect(songbird.products.RandomNumberV2.name).toEqual("RandomNumberV2");
        expect(songbird.products.Relay.name).toEqual("Relay");
        expect(songbird.products.RewardManager.name).toEqual("RewardManager");
        expect(songbird.products.RewardsV2.name).toEqual("RewardsV2");
        expect(songbird.products.Submission.name).toEqual("Submission");
        expect(songbird.products.TestFtsoV2.name).toEqual("TestFtsoV2");
        expect(songbird.products.VoterRegistry.name).toEqual("VoterRegistry");
        expect(songbird.products.VoterWhitelister.name).toEqual("VoterWhitelister");
        expect(songbird.products.WNat.name).toEqual("WNat");
        expect(songbird.products.WNatDelegationFee.name).toEqual("WNatDelegationFee");
    });

    test("Interface names are set for all products", () => {
        expect(songbird.products.AssetManagerController.interface).toEqual("IAssetManagerController");
        expect(songbird.products.AssetManagerFXRP.interface).toEqual("IAssetManager");
        expect(songbird.products.ClaimSetupManager.interface).toEqual("IClaimSetupManager");
        expect(songbird.products.EntityManager.interface).toEqual("IEntityManager");
        expect(songbird.products.FastUpdateIncentiveManager.interface).toEqual("IFastUpdateIncentiveManager");
        expect(songbird.products.FastUpdater.interface).toEqual("IFastUpdater");
        expect(songbird.products.FastUpdatesConfiguration.interface).toEqual("IFastUpdatesConfiguration");
        expect(songbird.products.FdcHub.interface).toEqual("IFdcHub");
        expect(songbird.products.FdcRequestFeeConfigurations.interface).toEqual("IFdcRequestFeeConfigurations");
        expect(songbird.products.FdcVerification.interface).toEqual("IFdcVerification");
        expect(songbird.products.FeeCalculator.interface).toEqual("IFeeCalculator");
        expect(songbird.products.FlareAssetRegistry.interface).toEqual("IFlareAssetRegistry");
        expect(songbird.products.FlareContractRegistry.interface).toEqual("IFlareContractRegistry");
        expect(songbird.products.FlareSystemsCalculator.interface).toEqual("IFlareSystemsCalculator");
        expect(songbird.products.FlareSystemsManager.interface).toEqual("IFlareSystemsManager");
        expect(songbird.products.FtsoFeedDecimals.interface).toEqual("IFtsoFeedDecimals");
        expect(songbird.products.FtsoFeedIdConverter.interface).toEqual("IFtsoFeedIdConverter");
        expect(songbird.products.FtsoFeedPublisher.interface).toEqual("IFtsoFeedPublisher");
        expect(songbird.products.FtsoInflationConfigurations.interface).toEqual("IFtsoInflationConfigurations");
        expect(songbird.products.FtsoManager.interface).toEqual("IFtsoManager");
        expect(songbird.products.FtsoRegistry.interface).toEqual("IFtsoRegistry");
        expect(songbird.products.FtsoRewardManager.interface).toEqual("IFtsoRewardManager");
        expect(songbird.products.FtsoRewardOffersManager.interface).toEqual("IFtsoRewardOffersManager");
        expect(songbird.products.FtsoV2.interface).toEqual("FtsoV2Interface");
        expect(songbird.products.GovernanceSettings.interface).toEqual("IGovernanceSettings");
        expect(songbird.products.GovernanceVotePower.interface).toEqual("IGovernanceVotePower");
        expect(songbird.products.PriceSubmitter.interface).toEqual("IPriceSubmitter");
        expect(songbird.products.ProtocolsV2.interface).toEqual("ProtocolsV2Interface");
        expect(songbird.products.RandomNumberV2.interface).toEqual("RandomNumberV2Interface");
        expect(songbird.products.Relay.interface).toEqual("IRelay");
        expect(songbird.products.RewardManager.interface).toEqual("IRewardManager");
        expect(songbird.products.RewardsV2.interface).toEqual("RewardsV2Interface");
        expect(songbird.products.Submission.interface).toEqual("ISubmission");
        expect(songbird.products.TestFtsoV2.interface).toEqual("TestFtsoV2Interface");
        expect(songbird.products.VoterRegistry.interface).toEqual("IVoterRegistry");
        expect(songbird.products.VoterWhitelister.interface).toEqual("IVoterWhitelister");
        expect(songbird.products.WNat.interface).toEqual("IWNat");
        expect(songbird.products.WNatDelegationFee.interface).toEqual("IWNatDelegationFee");
    });

    test("Registry names are set for all products", () => {
        expect(songbird.products.AssetManagerController.registry).toEqual("AssetManagerController");
        expect(songbird.products.AssetManagerFXRP.registry).toEqual("AssetManagerFXRP");
        expect(songbird.products.ClaimSetupManager.registry).toEqual("ClaimSetupManager");
        expect(songbird.products.EntityManager.registry).toEqual("EntityManager");
        expect(songbird.products.FastUpdateIncentiveManager.registry).toEqual("FastUpdateIncentiveManager");
        expect(songbird.products.FastUpdater.registry).toEqual("FastUpdater");
        expect(songbird.products.FastUpdatesConfiguration.registry).toEqual("FastUpdatesConfiguration");
        expect(songbird.products.FdcHub.registry).toEqual("FdcHub");
        expect(songbird.products.FdcRequestFeeConfigurations.registry).toEqual("FdcRequestFeeConfigurations");
        expect(songbird.products.FdcVerification.registry).toEqual("FdcVerification");
        expect(songbird.products.FeeCalculator.registry).toEqual("FeeCalculator");
        expect(songbird.products.FlareAssetRegistry.registry).toEqual("FlareAssetRegistry");
        expect(songbird.products.FlareContractRegistry.registry).toEqual("FlareContractRegistry");
        expect(songbird.products.FlareSystemsCalculator.registry).toEqual("FlareSystemsCalculator");
        expect(songbird.products.FlareSystemsManager.registry).toEqual("FlareSystemsManager");
        expect(songbird.products.FtsoFeedDecimals.registry).toEqual("FtsoFeedDecimals");
        expect(songbird.products.FtsoFeedIdConverter.registry).toEqual("FtsoFeedIdConverter");
        expect(songbird.products.FtsoFeedPublisher.registry).toEqual("FtsoFeedPublisher");
        expect(songbird.products.FtsoInflationConfigurations.registry).toEqual("FtsoInflationConfigurations");
        expect(songbird.products.FtsoManager.registry).toEqual("FtsoManager");
        expect(songbird.products.FtsoRegistry.registry).toEqual("FtsoRegistry");
        expect(songbird.products.FtsoRewardManager.registry).toEqual("FtsoRewardManager");
        expect(songbird.products.FtsoRewardOffersManager.registry).toEqual("FtsoRewardOffersManager");
        expect(songbird.products.FtsoV2.registry).toEqual("FtsoV2");
        expect(songbird.products.GovernanceSettings.registry).toEqual("GovernanceSettings");
        expect(songbird.products.GovernanceVotePower.registry).toEqual("GovernanceVotePower");
        expect(songbird.products.PriceSubmitter.registry).toEqual("PriceSubmitter");
        expect(songbird.products.ProtocolsV2.registry).toEqual("ProtocolsV2");
        expect(songbird.products.RandomNumberV2.registry).toEqual("RandomNumberV2");
        expect(songbird.products.Relay.registry).toEqual("Relay");
        expect(songbird.products.RewardManager.registry).toEqual("RewardManager");
        expect(songbird.products.RewardsV2.registry).toEqual("RewardsV2");
        expect(songbird.products.Submission.registry).toEqual("Submission");
        expect(songbird.products.TestFtsoV2.registry).toEqual("FtsoV2");
        expect(songbird.products.VoterRegistry.registry).toEqual("VoterRegistry");
        expect(songbird.products.VoterWhitelister.registry).toEqual("VoterWhitelister");
        expect(songbird.products.WNat.registry).toEqual("WNat");
        expect(songbird.products.WNatDelegationFee.registry).toEqual("WNatDelegationFee");
    });

    test("ABIs exist for all products", () => {
        expect(songbird.products.AssetManagerController.abi).toEqual(expect.any(Array));
        expect(songbird.products.AssetManagerFXRP.abi).toEqual(expect.any(Array));
        expect(songbird.products.ClaimSetupManager.abi).toEqual(expect.any(Array));
        expect(songbird.products.EntityManager.abi).toEqual(expect.any(Array));
        expect(songbird.products.FastUpdateIncentiveManager.abi).toEqual(expect.any(Array));
        expect(songbird.products.FastUpdater.abi).toEqual(expect.any(Array));
        expect(songbird.products.FastUpdatesConfiguration.abi).toEqual(expect.any(Array));
        expect(songbird.products.FdcHub.abi).toEqual(expect.any(Array));
        expect(songbird.products.FdcRequestFeeConfigurations.abi).toEqual(expect.any(Array));
        expect(songbird.products.FdcVerification.abi).toEqual(expect.any(Array));
        expect(songbird.products.FeeCalculator.abi).toEqual(expect.any(Array));
        expect(songbird.products.FlareAssetRegistry.abi).toEqual(expect.any(Array));
        expect(songbird.products.FlareContractRegistry.abi).toEqual(expect.any(Array));
        expect(songbird.products.FlareSystemsCalculator.abi).toEqual(expect.any(Array));
        expect(songbird.products.FlareSystemsManager.abi).toEqual(expect.any(Array));
        expect(songbird.products.FtsoFeedDecimals.abi).toEqual(expect.any(Array));
        expect(songbird.products.FtsoFeedIdConverter.abi).toEqual(expect.any(Array));
        expect(songbird.products.FtsoFeedPublisher.abi).toEqual(expect.any(Array));
        expect(songbird.products.FtsoInflationConfigurations.abi).toEqual(expect.any(Array));
        expect(songbird.products.FtsoManager.abi).toEqual(expect.any(Array));
        expect(songbird.products.FtsoRegistry.abi).toEqual(expect.any(Array));
        expect(songbird.products.FtsoRewardManager.abi).toEqual(expect.any(Array));
        expect(songbird.products.FtsoRewardOffersManager.abi).toEqual(expect.any(Array));
        expect(songbird.products.FtsoV2.abi).toEqual(expect.any(Array));
        expect(songbird.products.GovernanceSettings.abi).toEqual(expect.any(Array));
        expect(songbird.products.GovernanceVotePower.abi).toEqual(expect.any(Array));
        expect(songbird.products.PriceSubmitter.abi).toEqual(expect.any(Array));
        expect(songbird.products.ProtocolsV2.abi).toEqual(expect.any(Array));
        expect(songbird.products.RandomNumberV2.abi).toEqual(expect.any(Array));
        expect(songbird.products.Relay.abi).toEqual(expect.any(Array));
        expect(songbird.products.RewardManager.abi).toEqual(expect.any(Array));
        expect(songbird.products.RewardsV2.abi).toEqual(expect.any(Array));
        expect(songbird.products.Submission.abi).toEqual(expect.any(Array));
        expect(songbird.products.TestFtsoV2.abi).toEqual(expect.any(Array));
        expect(songbird.products.VoterRegistry.abi).toEqual(expect.any(Array));
        expect(songbird.products.VoterWhitelister.abi).toEqual(expect.any(Array));
        expect(songbird.products.WNat.abi).toEqual(expect.any(Array));
        expect(songbird.products.WNatDelegationFee.abi).toEqual(expect.any(Array));
    });

    test("nameToAbi finds every contract", () => {
        expect(nameToAbi("AssetManagerController", "songbird")).toEqual(songbird.interfaceAbis.IAssetManagerController);
        expect(nameToAbi("AssetManagerFXRP", "songbird")).toEqual(songbird.interfaceAbis.IAssetManager);
        expect(nameToAbi("ClaimSetupManager", "songbird")).toEqual(songbird.interfaceAbis.IClaimSetupManager);
        expect(nameToAbi("EntityManager", "songbird")).toEqual(songbird.interfaceAbis.IEntityManager);
        expect(nameToAbi("FastUpdateIncentiveManager", "songbird")).toEqual(
            songbird.interfaceAbis.IFastUpdateIncentiveManager
        );
        expect(nameToAbi("FastUpdater", "songbird")).toEqual(songbird.interfaceAbis.IFastUpdater);
        expect(nameToAbi("FastUpdatesConfiguration", "songbird")).toEqual(
            songbird.interfaceAbis.IFastUpdatesConfiguration
        );
        expect(nameToAbi("FdcHub", "songbird")).toEqual(songbird.interfaceAbis.IFdcHub);
        expect(nameToAbi("FdcRequestFeeConfigurations", "songbird")).toEqual(
            songbird.interfaceAbis.IFdcRequestFeeConfigurations
        );
        expect(nameToAbi("FdcVerification", "songbird")).toEqual(songbird.interfaceAbis.IFdcVerification);
        expect(nameToAbi("FeeCalculator", "songbird")).toEqual(songbird.interfaceAbis.IFeeCalculator);
        expect(nameToAbi("FlareAssetRegistry", "songbird")).toEqual(songbird.interfaceAbis.IFlareAssetRegistry);
        expect(nameToAbi("FlareContractRegistry", "songbird")).toEqual(songbird.interfaceAbis.IFlareContractRegistry);
        expect(nameToAbi("FlareSystemsCalculator", "songbird")).toEqual(songbird.interfaceAbis.IFlareSystemsCalculator);
        expect(nameToAbi("FlareSystemsManager", "songbird")).toEqual(songbird.interfaceAbis.IFlareSystemsManager);
        expect(nameToAbi("FtsoFeedDecimals", "songbird")).toEqual(songbird.interfaceAbis.IFtsoFeedDecimals);
        expect(nameToAbi("FtsoFeedIdConverter", "songbird")).toEqual(songbird.interfaceAbis.IFtsoFeedIdConverter);
        expect(nameToAbi("FtsoFeedPublisher", "songbird")).toEqual(songbird.interfaceAbis.IFtsoFeedPublisher);
        expect(nameToAbi("FtsoInflationConfigurations", "songbird")).toEqual(
            songbird.interfaceAbis.IFtsoInflationConfigurations
        );
        expect(nameToAbi("FtsoManager", "songbird")).toEqual(songbird.interfaceAbis.IFtsoManager);
        expect(nameToAbi("FtsoRegistry", "songbird")).toEqual(songbird.interfaceAbis.IFtsoRegistry);
        expect(nameToAbi("FtsoRewardManager", "songbird")).toEqual(songbird.interfaceAbis.IFtsoRewardManager);
        expect(nameToAbi("FtsoRewardOffersManager", "songbird")).toEqual(
            songbird.interfaceAbis.IFtsoRewardOffersManager
        );
        expect(nameToAbi("FtsoV2", "songbird")).toEqual(songbird.interfaceAbis.FtsoV2Interface);
        expect(nameToAbi("GovernanceSettings", "songbird")).toEqual(songbird.interfaceAbis.IGovernanceSettings);
        expect(nameToAbi("GovernanceVotePower", "songbird")).toEqual(songbird.interfaceAbis.IGovernanceVotePower);
        expect(nameToAbi("PriceSubmitter", "songbird")).toEqual(songbird.interfaceAbis.IPriceSubmitter);
        expect(nameToAbi("ProtocolsV2", "songbird")).toEqual(songbird.interfaceAbis.ProtocolsV2Interface);
        expect(nameToAbi("RandomNumberV2", "songbird")).toEqual(songbird.interfaceAbis.RandomNumberV2Interface);
        expect(nameToAbi("Relay", "songbird")).toEqual(songbird.interfaceAbis.IRelay);
        expect(nameToAbi("RewardManager", "songbird")).toEqual(songbird.interfaceAbis.IRewardManager);
        expect(nameToAbi("RewardsV2", "songbird")).toEqual(songbird.interfaceAbis.RewardsV2Interface);
        expect(nameToAbi("Submission", "songbird")).toEqual(songbird.interfaceAbis.ISubmission);
        expect(nameToAbi("TestFtsoV2", "songbird")).toEqual(songbird.interfaceAbis.TestFtsoV2Interface);
        expect(nameToAbi("VoterRegistry", "songbird")).toEqual(songbird.interfaceAbis.IVoterRegistry);
        expect(nameToAbi("VoterWhitelister", "songbird")).toEqual(songbird.interfaceAbis.IVoterWhitelister);
        expect(nameToAbi("WNat", "songbird")).toEqual(songbird.interfaceAbis.IWNat);
        expect(nameToAbi("WNatDelegationFee", "songbird")).toEqual(songbird.interfaceAbis.IWNatDelegationFee);

        expect(songbird.nameToAbi("AssetManagerController")).toEqual(songbird.interfaceAbis.IAssetManagerController);
        expect(songbird.nameToAbi("AssetManagerFXRP")).toEqual(songbird.interfaceAbis.IAssetManager);
        expect(songbird.nameToAbi("ClaimSetupManager")).toEqual(songbird.interfaceAbis.IClaimSetupManager);
        expect(songbird.nameToAbi("EntityManager")).toEqual(songbird.interfaceAbis.IEntityManager);
        expect(songbird.nameToAbi("FastUpdateIncentiveManager")).toEqual(
            songbird.interfaceAbis.IFastUpdateIncentiveManager
        );
        expect(songbird.nameToAbi("FastUpdater")).toEqual(songbird.interfaceAbis.IFastUpdater);
        expect(songbird.nameToAbi("FastUpdatesConfiguration")).toEqual(
            songbird.interfaceAbis.IFastUpdatesConfiguration
        );
        expect(songbird.nameToAbi("FdcHub")).toEqual(songbird.interfaceAbis.IFdcHub);
        expect(songbird.nameToAbi("FdcRequestFeeConfigurations")).toEqual(
            songbird.interfaceAbis.IFdcRequestFeeConfigurations
        );
        expect(songbird.nameToAbi("FdcVerification")).toEqual(songbird.interfaceAbis.IFdcVerification);
        expect(songbird.nameToAbi("FeeCalculator")).toEqual(songbird.interfaceAbis.IFeeCalculator);
        expect(songbird.nameToAbi("FlareAssetRegistry")).toEqual(songbird.interfaceAbis.IFlareAssetRegistry);
        expect(songbird.nameToAbi("FlareContractRegistry")).toEqual(songbird.interfaceAbis.IFlareContractRegistry);
        expect(songbird.nameToAbi("FlareSystemsCalculator")).toEqual(songbird.interfaceAbis.IFlareSystemsCalculator);
        expect(songbird.nameToAbi("FlareSystemsManager")).toEqual(songbird.interfaceAbis.IFlareSystemsManager);
        expect(songbird.nameToAbi("FtsoFeedDecimals")).toEqual(songbird.interfaceAbis.IFtsoFeedDecimals);
        expect(songbird.nameToAbi("FtsoFeedIdConverter")).toEqual(songbird.interfaceAbis.IFtsoFeedIdConverter);
        expect(songbird.nameToAbi("FtsoFeedPublisher")).toEqual(songbird.interfaceAbis.IFtsoFeedPublisher);
        expect(songbird.nameToAbi("FtsoInflationConfigurations")).toEqual(
            songbird.interfaceAbis.IFtsoInflationConfigurations
        );
        expect(songbird.nameToAbi("FtsoManager")).toEqual(songbird.interfaceAbis.IFtsoManager);
        expect(songbird.nameToAbi("FtsoRegistry")).toEqual(songbird.interfaceAbis.IFtsoRegistry);
        expect(songbird.nameToAbi("FtsoRewardManager")).toEqual(songbird.interfaceAbis.IFtsoRewardManager);
        expect(songbird.nameToAbi("FtsoRewardOffersManager")).toEqual(songbird.interfaceAbis.IFtsoRewardOffersManager);
        expect(songbird.nameToAbi("FtsoV2")).toEqual(songbird.interfaceAbis.FtsoV2Interface);
        expect(songbird.nameToAbi("GovernanceSettings")).toEqual(songbird.interfaceAbis.IGovernanceSettings);
        expect(songbird.nameToAbi("GovernanceVotePower")).toEqual(songbird.interfaceAbis.IGovernanceVotePower);
        expect(songbird.nameToAbi("PriceSubmitter")).toEqual(songbird.interfaceAbis.IPriceSubmitter);
        expect(songbird.nameToAbi("ProtocolsV2")).toEqual(songbird.interfaceAbis.ProtocolsV2Interface);
        expect(songbird.nameToAbi("RandomNumberV2")).toEqual(songbird.interfaceAbis.RandomNumberV2Interface);
        expect(songbird.nameToAbi("Relay")).toEqual(songbird.interfaceAbis.IRelay);
        expect(songbird.nameToAbi("RewardManager")).toEqual(songbird.interfaceAbis.IRewardManager);
        expect(songbird.nameToAbi("RewardsV2")).toEqual(songbird.interfaceAbis.RewardsV2Interface);
        expect(songbird.nameToAbi("Submission")).toEqual(songbird.interfaceAbis.ISubmission);
        expect(songbird.nameToAbi("TestFtsoV2")).toEqual(songbird.interfaceAbis.TestFtsoV2Interface);
        expect(songbird.nameToAbi("VoterRegistry")).toEqual(songbird.interfaceAbis.IVoterRegistry);
        expect(songbird.nameToAbi("VoterWhitelister")).toEqual(songbird.interfaceAbis.IVoterWhitelister);
        expect(songbird.nameToAbi("WNat")).toEqual(songbird.interfaceAbis.IWNat);
        expect(songbird.nameToAbi("WNatDelegationFee")).toEqual(songbird.interfaceAbis.IWNatDelegationFee);
    });

    test("interfaceToAbi finds every contract", () => {
        expect(interfaceToAbi("AgentInfo", "songbird")).toEqual(songbird.interfaceAbis.AgentInfo);
        expect(interfaceToAbi("AgentSettings", "songbird")).toEqual(songbird.interfaceAbis.AgentSettings);
        expect(interfaceToAbi("AggregatorV3Interface", "songbird")).toEqual(
            songbird.interfaceAbis.AggregatorV3Interface
        );
        expect(interfaceToAbi("AssetManagerSettings", "songbird")).toEqual(songbird.interfaceAbis.AssetManagerSettings);
        expect(interfaceToAbi("AvailableAgentInfo", "songbird")).toEqual(songbird.interfaceAbis.AvailableAgentInfo);
        expect(interfaceToAbi("CollateralReservationInfo", "songbird")).toEqual(
            songbird.interfaceAbis.CollateralReservationInfo
        );
        expect(interfaceToAbi("CollateralType", "songbird")).toEqual(songbird.interfaceAbis.CollateralType);
        expect(interfaceToAbi("ContractRegistry", "songbird")).toEqual(songbird.interfaceAbis.ContractRegistry);
        expect(interfaceToAbi("EmergencyPause", "songbird")).toEqual(songbird.interfaceAbis.EmergencyPause);
        expect(interfaceToAbi("FtsoV2Interface", "songbird")).toEqual(songbird.interfaceAbis.FtsoV2Interface);
        expect(interfaceToAbi("IAddressUpdatable", "songbird")).toEqual(songbird.interfaceAbis.IAddressUpdatable);
        expect(interfaceToAbi("IAddressValidator", "songbird")).toEqual(songbird.interfaceAbis.IAddressValidator);
        expect(interfaceToAbi("IAddressValidity", "songbird")).toEqual(songbird.interfaceAbis.IAddressValidity);
        expect(interfaceToAbi("IAddressValidityVerification", "songbird")).toEqual(
            songbird.interfaceAbis.IAddressValidityVerification
        );
        expect(interfaceToAbi("IAgentAlwaysAllowedMinters", "songbird")).toEqual(
            songbird.interfaceAbis.IAgentAlwaysAllowedMinters
        );
        expect(interfaceToAbi("IAgentOwnerRegistry", "songbird")).toEqual(songbird.interfaceAbis.IAgentOwnerRegistry);
        expect(interfaceToAbi("IAgentPing", "songbird")).toEqual(songbird.interfaceAbis.IAgentPing);
        expect(interfaceToAbi("IAgentVaultsFacet", "songbird")).toEqual(songbird.interfaceAbis.IAgentVaultsFacet);
        expect(interfaceToAbi("IAssetManager", "songbird")).toEqual(songbird.interfaceAbis.IAssetManager);
        expect(interfaceToAbi("IAssetManagerAgents", "songbird")).toEqual(songbird.interfaceAbis.IAssetManagerAgents);
        expect(interfaceToAbi("IAssetManagerController", "songbird")).toEqual(
            songbird.interfaceAbis.IAssetManagerController
        );
        expect(interfaceToAbi("IAssetManagerEvents", "songbird")).toEqual(songbird.interfaceAbis.IAssetManagerEvents);
        expect(interfaceToAbi("IAssetManagerInfo", "songbird")).toEqual(songbird.interfaceAbis.IAssetManagerInfo);
        expect(interfaceToAbi("IAssetManagerLiquidation", "songbird")).toEqual(
            songbird.interfaceAbis.IAssetManagerLiquidation
        );
        expect(interfaceToAbi("IAssetManagerMinting", "songbird")).toEqual(songbird.interfaceAbis.IAssetManagerMinting);
        expect(interfaceToAbi("IAssetManagerRedemption", "songbird")).toEqual(
            songbird.interfaceAbis.IAssetManagerRedemption
        );
        expect(interfaceToAbi("IBalanceDecreasingTransaction", "songbird")).toEqual(
            songbird.interfaceAbis.IBalanceDecreasingTransaction
        );
        expect(interfaceToAbi("IBalanceDecreasingTransactionVerification", "songbird")).toEqual(
            songbird.interfaceAbis.IBalanceDecreasingTransactionVerification
        );
        expect(interfaceToAbi("IBridgeRoutesFacet", "songbird")).toEqual(songbird.interfaceAbis.IBridgeRoutesFacet);
        expect(interfaceToAbi("IBridgingSubaccount", "songbird")).toEqual(songbird.interfaceAbis.IBridgingSubaccount);
        expect(interfaceToAbi("ICChainStake", "songbird")).toEqual(songbird.interfaceAbis.ICChainStake);
        expect(interfaceToAbi("ICChainVotePower", "songbird")).toEqual(songbird.interfaceAbis.ICChainVotePower);
        expect(interfaceToAbi("IClaimSetupManager", "songbird")).toEqual(songbird.interfaceAbis.IClaimSetupManager);
        expect(interfaceToAbi("ICollateralizable", "songbird")).toEqual(songbird.interfaceAbis.ICollateralizable);
        expect(interfaceToAbi("IComposeReceiverAccountBase", "songbird")).toEqual(
            songbird.interfaceAbis.IComposeReceiverAccountBase
        );
        expect(interfaceToAbi("IComposeTransportFacet", "songbird")).toEqual(
            songbird.interfaceAbis.IComposeTransportFacet
        );
        expect(interfaceToAbi("IConfirmedBlockHeightExists", "songbird")).toEqual(
            songbird.interfaceAbis.IConfirmedBlockHeightExists
        );
        expect(interfaceToAbi("IConfirmedBlockHeightExistsVerification", "songbird")).toEqual(
            songbird.interfaceAbis.IConfirmedBlockHeightExistsVerification
        );
        expect(interfaceToAbi("IControlledAccount", "songbird")).toEqual(songbird.interfaceAbis.IControlledAccount);
        expect(interfaceToAbi("ICoreVaultClient", "songbird")).toEqual(songbird.interfaceAbis.ICoreVaultClient);
        expect(interfaceToAbi("ICoreVaultClientSettings", "songbird")).toEqual(
            songbird.interfaceAbis.ICoreVaultClientSettings
        );
        expect(interfaceToAbi("ICoreVaultManager", "songbird")).toEqual(songbird.interfaceAbis.ICoreVaultManager);
        expect(interfaceToAbi("IDelegationAccount", "songbird")).toEqual(songbird.interfaceAbis.IDelegationAccount);
        expect(interfaceToAbi("IDiamond", "songbird")).toEqual(songbird.interfaceAbis.IDiamond);
        expect(interfaceToAbi("IDiamondCut", "songbird")).toEqual(songbird.interfaceAbis.IDiamondCut);
        expect(interfaceToAbi("IDiamondGovernance", "songbird")).toEqual(songbird.interfaceAbis.IDiamondGovernance);
        expect(interfaceToAbi("IDiamondLoupe", "songbird")).toEqual(songbird.interfaceAbis.IDiamondLoupe);
        expect(interfaceToAbi("IDirectMinting", "songbird")).toEqual(songbird.interfaceAbis.IDirectMinting);
        expect(interfaceToAbi("IDirectMintingSettings", "songbird")).toEqual(
            songbird.interfaceAbis.IDirectMintingSettings
        );
        expect(interfaceToAbi("IERC165", "songbird")).toEqual(songbird.interfaceAbis.IERC165);
        expect(interfaceToAbi("IERC173", "songbird")).toEqual(songbird.interfaceAbis.IERC173);
        expect(interfaceToAbi("IEVMTransaction", "songbird")).toEqual(songbird.interfaceAbis.IEVMTransaction);
        expect(interfaceToAbi("IEVMTransactionVerification", "songbird")).toEqual(
            songbird.interfaceAbis.IEVMTransactionVerification
        );
        expect(interfaceToAbi("IEntityManager", "songbird")).toEqual(songbird.interfaceAbis.IEntityManager);
        expect(interfaceToAbi("IExecutorsFacet", "songbird")).toEqual(songbird.interfaceAbis.IExecutorsFacet);
        expect(interfaceToAbi("IExtensionGovernance", "songbird")).toEqual(songbird.interfaceAbis.IExtensionGovernance);
        expect(interfaceToAbi("IExtensionManager", "songbird")).toEqual(songbird.interfaceAbis.IExtensionManager);
        expect(interfaceToAbi("IExternalAddresses", "songbird")).toEqual(songbird.interfaceAbis.IExternalAddresses);
        expect(interfaceToAbi("IExternalNetwork", "songbird")).toEqual(songbird.interfaceAbis.IExternalNetwork);
        expect(interfaceToAbi("IFAsset", "songbird")).toEqual(songbird.interfaceAbis.IFAsset);
        expect(interfaceToAbi("IFAssetRedeemComposer", "songbird")).toEqual(
            songbird.interfaceAbis.IFAssetRedeemComposer
        );
        expect(interfaceToAbi("IFAssetRedeemerAccount", "songbird")).toEqual(
            songbird.interfaceAbis.IFAssetRedeemerAccount
        );
        expect(interfaceToAbi("IFastUpdateIncentiveManager", "songbird")).toEqual(
            songbird.interfaceAbis.IFastUpdateIncentiveManager
        );
        expect(interfaceToAbi("IFastUpdater", "songbird")).toEqual(songbird.interfaceAbis.IFastUpdater);
        expect(interfaceToAbi("IFastUpdatesConfiguration", "songbird")).toEqual(
            songbird.interfaceAbis.IFastUpdatesConfiguration
        );
        expect(interfaceToAbi("IFdc2Hub", "songbird")).toEqual(songbird.interfaceAbis.IFdc2Hub);
        expect(interfaceToAbi("IFdc2InflationConfigurations", "songbird")).toEqual(
            songbird.interfaceAbis.IFdc2InflationConfigurations
        );
        expect(interfaceToAbi("IFdc2RequestFeeConfigurations", "songbird")).toEqual(
            songbird.interfaceAbis.IFdc2RequestFeeConfigurations
        );
        expect(interfaceToAbi("IFdc2RewardOffersManager", "songbird")).toEqual(
            songbird.interfaceAbis.IFdc2RewardOffersManager
        );
        expect(interfaceToAbi("IFdc2Verification", "songbird")).toEqual(songbird.interfaceAbis.IFdc2Verification);
        expect(interfaceToAbi("IFdcHub", "songbird")).toEqual(songbird.interfaceAbis.IFdcHub);
        expect(interfaceToAbi("IFdcInflationConfigurations", "songbird")).toEqual(
            songbird.interfaceAbis.IFdcInflationConfigurations
        );
        expect(interfaceToAbi("IFdcRequestFeeConfigurations", "songbird")).toEqual(
            songbird.interfaceAbis.IFdcRequestFeeConfigurations
        );
        expect(interfaceToAbi("IFdcVerification", "songbird")).toEqual(songbird.interfaceAbis.IFdcVerification);
        expect(interfaceToAbi("IFeeCalculator", "songbird")).toEqual(songbird.interfaceAbis.IFeeCalculator);
        expect(interfaceToAbi("IFlareAssetRegistry", "songbird")).toEqual(songbird.interfaceAbis.IFlareAssetRegistry);
        expect(interfaceToAbi("IFlareContractRegistry", "songbird")).toEqual(
            songbird.interfaceAbis.IFlareContractRegistry
        );
        expect(interfaceToAbi("IFlareDaemonize", "songbird")).toEqual(songbird.interfaceAbis.IFlareDaemonize);
        expect(interfaceToAbi("IFlareGovernance", "songbird")).toEqual(songbird.interfaceAbis.IFlareGovernance);
        expect(interfaceToAbi("IFlareSystemsCalculator", "songbird")).toEqual(
            songbird.interfaceAbis.IFlareSystemsCalculator
        );
        expect(interfaceToAbi("IFlareSystemsManager", "songbird")).toEqual(songbird.interfaceAbis.IFlareSystemsManager);
        expect(interfaceToAbi("IFlareTeeManager", "songbird")).toEqual(songbird.interfaceAbis.IFlareTeeManager);
        expect(interfaceToAbi("IFlareTeeManagerAdmin", "songbird")).toEqual(
            songbird.interfaceAbis.IFlareTeeManagerAdmin
        );
        expect(interfaceToAbi("IFlareTeeManagerMachines", "songbird")).toEqual(
            songbird.interfaceAbis.IFlareTeeManagerMachines
        );
        expect(interfaceToAbi("IFlareTeeManagerOperations", "songbird")).toEqual(
            songbird.interfaceAbis.IFlareTeeManagerOperations
        );
        expect(interfaceToAbi("IFlareTeeManagerWalletKeys", "songbird")).toEqual(
            songbird.interfaceAbis.IFlareTeeManagerWalletKeys
        );
        expect(interfaceToAbi("IFlareTeeManagerWallets", "songbird")).toEqual(
            songbird.interfaceAbis.IFlareTeeManagerWallets
        );
        expect(interfaceToAbi("IForbiddenAddressList", "songbird")).toEqual(
            songbird.interfaceAbis.IForbiddenAddressList
        );
        expect(interfaceToAbi("IFtso", "songbird")).toEqual(songbird.interfaceAbis.IFtso);
        expect(interfaceToAbi("IFtsoFeedDecimals", "songbird")).toEqual(songbird.interfaceAbis.IFtsoFeedDecimals);
        expect(interfaceToAbi("IFtsoFeedIdConverter", "songbird")).toEqual(songbird.interfaceAbis.IFtsoFeedIdConverter);
        expect(interfaceToAbi("IFtsoFeedPublisher", "songbird")).toEqual(songbird.interfaceAbis.IFtsoFeedPublisher);
        expect(interfaceToAbi("IFtsoGenesis", "songbird")).toEqual(songbird.interfaceAbis.IFtsoGenesis);
        expect(interfaceToAbi("IFtsoInflationConfigurations", "songbird")).toEqual(
            songbird.interfaceAbis.IFtsoInflationConfigurations
        );
        expect(interfaceToAbi("IFtsoManager", "songbird")).toEqual(songbird.interfaceAbis.IFtsoManager);
        expect(interfaceToAbi("IFtsoManagerGenesis", "songbird")).toEqual(songbird.interfaceAbis.IFtsoManagerGenesis);
        expect(interfaceToAbi("IFtsoRegistry", "songbird")).toEqual(songbird.interfaceAbis.IFtsoRegistry);
        expect(interfaceToAbi("IFtsoRegistryGenesis", "songbird")).toEqual(songbird.interfaceAbis.IFtsoRegistryGenesis);
        expect(interfaceToAbi("IFtsoRewardManager", "songbird")).toEqual(songbird.interfaceAbis.IFtsoRewardManager);
        expect(interfaceToAbi("IFtsoRewardOffersManager", "songbird")).toEqual(
            songbird.interfaceAbis.IFtsoRewardOffersManager
        );
        expect(interfaceToAbi("IGenericRewardManager", "songbird")).toEqual(
            songbird.interfaceAbis.IGenericRewardManager
        );
        expect(interfaceToAbi("IGovernanceSettings", "songbird")).toEqual(songbird.interfaceAbis.IGovernanceSettings);
        expect(interfaceToAbi("IGovernanceVotePower", "songbird")).toEqual(songbird.interfaceAbis.IGovernanceVotePower);
        expect(interfaceToAbi("IGovernor", "songbird")).toEqual(songbird.interfaceAbis.IGovernor);
        expect(interfaceToAbi("IIAddressUpdatable", "songbird")).toEqual(songbird.interfaceAbis.IIAddressUpdatable);
        expect(interfaceToAbi("IIAddressUpdater", "songbird")).toEqual(songbird.interfaceAbis.IIAddressUpdater);
        expect(interfaceToAbi("IIClaimSetupManager", "songbird")).toEqual(songbird.interfaceAbis.IIClaimSetupManager);
        expect(interfaceToAbi("IICleanable", "songbird")).toEqual(songbird.interfaceAbis.IICleanable);
        expect(interfaceToAbi("IICleanupBlockNumberManager", "songbird")).toEqual(
            songbird.interfaceAbis.IICleanupBlockNumberManager
        );
        expect(interfaceToAbi("IICustomFeed", "songbird")).toEqual(songbird.interfaceAbis.IICustomFeed);
        expect(interfaceToAbi("IIERC20WithMetadata", "songbird")).toEqual(songbird.interfaceAbis.IIERC20WithMetadata);
        expect(interfaceToAbi("IIEntityManager", "songbird")).toEqual(songbird.interfaceAbis.IIEntityManager);
        expect(interfaceToAbi("IIFastUpdaterView", "songbird")).toEqual(songbird.interfaceAbis.IIFastUpdaterView);
        expect(interfaceToAbi("IIFlareAssetRegistry", "songbird")).toEqual(songbird.interfaceAbis.IIFlareAssetRegistry);
        expect(interfaceToAbi("IIFlareAssetRegistryProvider", "songbird")).toEqual(
            songbird.interfaceAbis.IIFlareAssetRegistryProvider
        );
        expect(interfaceToAbi("IIFlareGovernance", "songbird")).toEqual(songbird.interfaceAbis.IIFlareGovernance);
        expect(interfaceToAbi("IIFlareSystemsCalculator", "songbird")).toEqual(
            songbird.interfaceAbis.IIFlareSystemsCalculator
        );
        expect(interfaceToAbi("IIFlareSystemsManager", "songbird")).toEqual(
            songbird.interfaceAbis.IIFlareSystemsManager
        );
        expect(interfaceToAbi("IIFtso", "songbird")).toEqual(songbird.interfaceAbis.IIFtso);
        expect(interfaceToAbi("IIFtsoFeedPublisher", "songbird")).toEqual(songbird.interfaceAbis.IIFtsoFeedPublisher);
        expect(interfaceToAbi("IIFtsoManager", "songbird")).toEqual(songbird.interfaceAbis.IIFtsoManager);
        expect(interfaceToAbi("IIFtsoManagerProxy", "songbird")).toEqual(songbird.interfaceAbis.IIFtsoManagerProxy);
        expect(interfaceToAbi("IIFtsoManagerV1", "songbird")).toEqual(songbird.interfaceAbis.IIFtsoManagerV1);
        expect(interfaceToAbi("IIFtsoRegistry", "songbird")).toEqual(songbird.interfaceAbis.IIFtsoRegistry);
        expect(interfaceToAbi("IIFtsoRegistryV1", "songbird")).toEqual(songbird.interfaceAbis.IIFtsoRegistryV1);
        expect(interfaceToAbi("IIFtsoRewardManager", "songbird")).toEqual(songbird.interfaceAbis.IIFtsoRewardManager);
        expect(interfaceToAbi("IIGovernanceVotePower", "songbird")).toEqual(
            songbird.interfaceAbis.IIGovernanceVotePower
        );
        expect(interfaceToAbi("IIGovernorProposer", "songbird")).toEqual(songbird.interfaceAbis.IIGovernorProposer);
        expect(interfaceToAbi("IIInflationAllocation", "songbird")).toEqual(
            songbird.interfaceAbis.IIInflationAllocation
        );
        expect(interfaceToAbi("IIInflationReceiver", "songbird")).toEqual(songbird.interfaceAbis.IIInflationReceiver);
        expect(interfaceToAbi("IIInflationReceiverV1", "songbird")).toEqual(
            songbird.interfaceAbis.IIInflationReceiverV1
        );
        expect(interfaceToAbi("IIInflationV1", "songbird")).toEqual(songbird.interfaceAbis.IIInflationV1);
        expect(interfaceToAbi("IINodePossessionVerifier", "songbird")).toEqual(
            songbird.interfaceAbis.IINodePossessionVerifier
        );
        expect(interfaceToAbi("IIPollingFoundation", "songbird")).toEqual(songbird.interfaceAbis.IIPollingFoundation);
        expect(interfaceToAbi("IIPollingManagementGroup", "songbird")).toEqual(
            songbird.interfaceAbis.IIPollingManagementGroup
        );
        expect(interfaceToAbi("IIPreInflationCalculation", "songbird")).toEqual(
            songbird.interfaceAbis.IIPreInflationCalculation
        );
        expect(interfaceToAbi("IIPriceSubmitter", "songbird")).toEqual(songbird.interfaceAbis.IIPriceSubmitter);
        expect(interfaceToAbi("IIPublicKeyVerifier", "songbird")).toEqual(songbird.interfaceAbis.IIPublicKeyVerifier);
        expect(interfaceToAbi("IIRandomProvider", "songbird")).toEqual(songbird.interfaceAbis.IIRandomProvider);
        expect(interfaceToAbi("IIRelay", "songbird")).toEqual(songbird.interfaceAbis.IIRelay);
        expect(interfaceToAbi("IIRewardEpochSwitchoverTrigger", "songbird")).toEqual(
            songbird.interfaceAbis.IIRewardEpochSwitchoverTrigger
        );
        expect(interfaceToAbi("IIRewardManager", "songbird")).toEqual(songbird.interfaceAbis.IIRewardManager);
        expect(interfaceToAbi("IISubmission", "songbird")).toEqual(songbird.interfaceAbis.IISubmission);
        expect(interfaceToAbi("IISupply", "songbird")).toEqual(songbird.interfaceAbis.IISupply);
        expect(interfaceToAbi("IITokenPool", "songbird")).toEqual(songbird.interfaceAbis.IITokenPool);
        expect(interfaceToAbi("IIVPContract", "songbird")).toEqual(songbird.interfaceAbis.IIVPContract);
        expect(interfaceToAbi("IIVPToken", "songbird")).toEqual(songbird.interfaceAbis.IIVPToken);
        expect(interfaceToAbi("IIVoterRegistrationTrigger", "songbird")).toEqual(
            songbird.interfaceAbis.IIVoterRegistrationTrigger
        );
        expect(interfaceToAbi("IIVoterRegistry", "songbird")).toEqual(songbird.interfaceAbis.IIVoterRegistry);
        expect(interfaceToAbi("IIVoterWhitelister", "songbird")).toEqual(songbird.interfaceAbis.IIVoterWhitelister);
        expect(interfaceToAbi("IIncreaseManager", "songbird")).toEqual(songbird.interfaceAbis.IIncreaseManager);
        expect(interfaceToAbi("IInflationGenesis", "songbird")).toEqual(songbird.interfaceAbis.IInflationGenesis);
        expect(interfaceToAbi("IInstructionFeesFacet", "songbird")).toEqual(
            songbird.interfaceAbis.IInstructionFeesFacet
        );
        expect(interfaceToAbi("IInstructions", "songbird")).toEqual(songbird.interfaceAbis.IInstructions);
        expect(interfaceToAbi("IInstructionsFacet", "songbird")).toEqual(songbird.interfaceAbis.IInstructionsFacet);
        expect(interfaceToAbi("ILoanSubaccount", "songbird")).toEqual(songbird.interfaceAbis.ILoanSubaccount);
        expect(interfaceToAbi("IMachineEmergencyPause", "songbird")).toEqual(
            songbird.interfaceAbis.IMachineEmergencyPause
        );
        expect(interfaceToAbi("IMachineManager", "songbird")).toEqual(songbird.interfaceAbis.IMachineManager);
        expect(interfaceToAbi("IMachinePathManager", "songbird")).toEqual(songbird.interfaceAbis.IMachinePathManager);
        expect(interfaceToAbi("IMasterAccountController", "songbird")).toEqual(
            songbird.interfaceAbis.IMasterAccountController
        );
        expect(interfaceToAbi("IMemoInstructionsFacet", "songbird")).toEqual(
            songbird.interfaceAbis.IMemoInstructionsFacet
        );
        expect(interfaceToAbi("IMintingTagManager", "songbird")).toEqual(songbird.interfaceAbis.IMintingTagManager);
        expect(interfaceToAbi("IMorpho", "songbird")).toEqual(songbird.interfaceAbis.IMorpho);
        expect(interfaceToAbi("IMorphoLoanMarketsFacet", "songbird")).toEqual(
            songbird.interfaceAbis.IMorphoLoanMarketsFacet
        );
        expect(interfaceToAbi("IMorphoLoanSubaccountRemote", "songbird")).toEqual(
            songbird.interfaceAbis.IMorphoLoanSubaccountRemote
        );
        expect(interfaceToAbi("IOperationFees", "songbird")).toEqual(songbird.interfaceAbis.IOperationFees);
        expect(interfaceToAbi("IOwnableWithTimelock", "songbird")).toEqual(songbird.interfaceAbis.IOwnableWithTimelock);
        expect(interfaceToAbi("IOwnerAllowlist", "songbird")).toEqual(songbird.interfaceAbis.IOwnerAllowlist);
        expect(interfaceToAbi("IPMWFeeProof", "songbird")).toEqual(songbird.interfaceAbis.IPMWFeeProof);
        expect(interfaceToAbi("IPMWMultisigAccountConfigured", "songbird")).toEqual(
            songbird.interfaceAbis.IPMWMultisigAccountConfigured
        );
        expect(interfaceToAbi("IPMWMultisigUtxoConfigured", "songbird")).toEqual(
            songbird.interfaceAbis.IPMWMultisigUtxoConfigured
        );
        expect(interfaceToAbi("IPMWPaymentStatus", "songbird")).toEqual(songbird.interfaceAbis.IPMWPaymentStatus);
        expect(interfaceToAbi("IPauseFacet", "songbird")).toEqual(songbird.interfaceAbis.IPauseFacet);
        expect(interfaceToAbi("IPayment", "songbird")).toEqual(songbird.interfaceAbis.IPayment);
        expect(interfaceToAbi("IPaymentProofsFacet", "songbird")).toEqual(songbird.interfaceAbis.IPaymentProofsFacet);
        expect(interfaceToAbi("IPaymentVerification", "songbird")).toEqual(songbird.interfaceAbis.IPaymentVerification);
        expect(interfaceToAbi("IPersonalAccount", "songbird")).toEqual(songbird.interfaceAbis.IPersonalAccount);
        expect(interfaceToAbi("IPersonalAccountBase", "songbird")).toEqual(songbird.interfaceAbis.IPersonalAccountBase);
        expect(interfaceToAbi("IPersonalAccountRemote", "songbird")).toEqual(
            songbird.interfaceAbis.IPersonalAccountRemote
        );
        expect(interfaceToAbi("IPersonalAccountsFacet", "songbird")).toEqual(
            songbird.interfaceAbis.IPersonalAccountsFacet
        );
        expect(interfaceToAbi("IPollingFtso", "songbird")).toEqual(songbird.interfaceAbis.IPollingFtso);
        expect(interfaceToAbi("IPollingManagementGroup", "songbird")).toEqual(
            songbird.interfaceAbis.IPollingManagementGroup
        );
        expect(interfaceToAbi("IPriceSubmitter", "songbird")).toEqual(songbird.interfaceAbis.IPriceSubmitter);
        expect(interfaceToAbi("IRNat", "songbird")).toEqual(songbird.interfaceAbis.IRNat);
        expect(interfaceToAbi("IRNatAccount", "songbird")).toEqual(songbird.interfaceAbis.IRNatAccount);
        expect(interfaceToAbi("IRandomProvider", "songbird")).toEqual(songbird.interfaceAbis.IRandomProvider);
        expect(interfaceToAbi("IReaderFacet", "songbird")).toEqual(songbird.interfaceAbis.IReaderFacet);
        expect(interfaceToAbi("IRedeemExtended", "songbird")).toEqual(songbird.interfaceAbis.IRedeemExtended);
        expect(interfaceToAbi("IRedeemExtendedSettings", "songbird")).toEqual(
            songbird.interfaceAbis.IRedeemExtendedSettings
        );
        expect(interfaceToAbi("IRedeemingSubaccount", "songbird")).toEqual(songbird.interfaceAbis.IRedeemingSubaccount);
        expect(interfaceToAbi("IRedemptionTimeExtension", "songbird")).toEqual(
            songbird.interfaceAbis.IRedemptionTimeExtension
        );
        expect(interfaceToAbi("IReferencedPaymentNonexistence", "songbird")).toEqual(
            songbird.interfaceAbis.IReferencedPaymentNonexistence
        );
        expect(interfaceToAbi("IReferencedPaymentNonexistenceVerification", "songbird")).toEqual(
            songbird.interfaceAbis.IReferencedPaymentNonexistenceVerification
        );
        expect(interfaceToAbi("IRelay", "songbird")).toEqual(songbird.interfaceAbis.IRelay);
        expect(interfaceToAbi("IRewardManager", "songbird")).toEqual(songbird.interfaceAbis.IRewardManager);
        expect(interfaceToAbi("ISafeMinimal", "songbird")).toEqual(songbird.interfaceAbis.ISafeMinimal);
        expect(interfaceToAbi("ISubaccount", "songbird")).toEqual(songbird.interfaceAbis.ISubaccount);
        expect(interfaceToAbi("ISubaccountsFacet", "songbird")).toEqual(songbird.interfaceAbis.ISubaccountsFacet);
        expect(interfaceToAbi("ISubmission", "songbird")).toEqual(songbird.interfaceAbis.ISubmission);
        expect(interfaceToAbi("ITeeAvailabilityCheck", "songbird")).toEqual(
            songbird.interfaceAbis.ITeeAvailabilityCheck
        );
        expect(interfaceToAbi("ITeeCommonErrors", "songbird")).toEqual(songbird.interfaceAbis.ITeeCommonErrors);
        expect(interfaceToAbi("ITeeExtensionStateVerifier", "songbird")).toEqual(
            songbird.interfaceAbis.ITeeExtensionStateVerifier
        );
        expect(interfaceToAbi("ITeePayments", "songbird")).toEqual(songbird.interfaceAbis.ITeePayments);
        expect(interfaceToAbi("ITeePaymentsBase", "songbird")).toEqual(songbird.interfaceAbis.ITeePaymentsBase);
        expect(interfaceToAbi("ITeePaymentsConfigVerifier", "songbird")).toEqual(
            songbird.interfaceAbis.ITeePaymentsConfigVerifier
        );
        expect(interfaceToAbi("ITeePaymentsFeeScheduleManager", "songbird")).toEqual(
            songbird.interfaceAbis.ITeePaymentsFeeScheduleManager
        );
        expect(interfaceToAbi("ITeePaymentsModel", "songbird")).toEqual(songbird.interfaceAbis.ITeePaymentsModel);
        expect(interfaceToAbi("ITeePaymentsRegistry", "songbird")).toEqual(songbird.interfaceAbis.ITeePaymentsRegistry);
        expect(interfaceToAbi("ITeePaymentsUtxo", "songbird")).toEqual(songbird.interfaceAbis.ITeePaymentsUtxo);
        expect(interfaceToAbi("ITeeRewardOffersManager", "songbird")).toEqual(
            songbird.interfaceAbis.ITeeRewardOffersManager
        );
        expect(interfaceToAbi("ITimelockFacet", "songbird")).toEqual(songbird.interfaceAbis.ITimelockFacet);
        expect(interfaceToAbi("ITypeTemplate", "songbird")).toEqual(songbird.interfaceAbis.ITypeTemplate);
        expect(interfaceToAbi("ITypeTemplateVerification", "songbird")).toEqual(
            songbird.interfaceAbis.ITypeTemplateVerification
        );
        expect(interfaceToAbi("IUpdateValidators", "songbird")).toEqual(songbird.interfaceAbis.IUpdateValidators);
        expect(interfaceToAbi("IVPContractEvents", "songbird")).toEqual(songbird.interfaceAbis.IVPContractEvents);
        expect(interfaceToAbi("IVPToken", "songbird")).toEqual(songbird.interfaceAbis.IVPToken);
        expect(interfaceToAbi("IValidatorRewardOffersManager", "songbird")).toEqual(
            songbird.interfaceAbis.IValidatorRewardOffersManager
        );
        expect(interfaceToAbi("IVaultsFacet", "songbird")).toEqual(songbird.interfaceAbis.IVaultsFacet);
        expect(interfaceToAbi("IVerification", "songbird")).toEqual(songbird.interfaceAbis.IVerification);
        expect(interfaceToAbi("IVoterPreRegistry", "songbird")).toEqual(songbird.interfaceAbis.IVoterPreRegistry);
        expect(interfaceToAbi("IVoterRegistry", "songbird")).toEqual(songbird.interfaceAbis.IVoterRegistry);
        expect(interfaceToAbi("IVoterWhitelister", "songbird")).toEqual(songbird.interfaceAbis.IVoterWhitelister);
        expect(interfaceToAbi("IVrf", "songbird")).toEqual(songbird.interfaceAbis.IVrf);
        expect(interfaceToAbi("IVrfVerifier", "songbird")).toEqual(songbird.interfaceAbis.IVrfVerifier);
        expect(interfaceToAbi("IWNat", "songbird")).toEqual(songbird.interfaceAbis.IWNat);
        expect(interfaceToAbi("IWNatDelegationFee", "songbird")).toEqual(songbird.interfaceAbis.IWNatDelegationFee);
        expect(interfaceToAbi("IWalletBackupManager", "songbird")).toEqual(songbird.interfaceAbis.IWalletBackupManager);
        expect(interfaceToAbi("IWalletKeyManager", "songbird")).toEqual(songbird.interfaceAbis.IWalletKeyManager);
        expect(interfaceToAbi("IWalletManager", "songbird")).toEqual(songbird.interfaceAbis.IWalletManager);
        expect(interfaceToAbi("IWalletProjectManager", "songbird")).toEqual(
            songbird.interfaceAbis.IWalletProjectManager
        );
        expect(interfaceToAbi("IWalletProjectPause", "songbird")).toEqual(songbird.interfaceAbis.IWalletProjectPause);
        expect(interfaceToAbi("IWeb2Json", "songbird")).toEqual(songbird.interfaceAbis.IWeb2Json);
        expect(interfaceToAbi("IWeb2JsonVerification", "songbird")).toEqual(
            songbird.interfaceAbis.IWeb2JsonVerification
        );
        expect(interfaceToAbi("IXRPPayment", "songbird")).toEqual(songbird.interfaceAbis.IXRPPayment);
        expect(interfaceToAbi("IXRPPaymentNonexistence", "songbird")).toEqual(
            songbird.interfaceAbis.IXRPPaymentNonexistence
        );
        expect(interfaceToAbi("IXRPPaymentNonexistenceVerification", "songbird")).toEqual(
            songbird.interfaceAbis.IXRPPaymentNonexistenceVerification
        );
        expect(interfaceToAbi("IXRPPaymentVerification", "songbird")).toEqual(
            songbird.interfaceAbis.IXRPPaymentVerification
        );
        expect(interfaceToAbi("IXrplProviderWalletsFacet", "songbird")).toEqual(
            songbird.interfaceAbis.IXrplProviderWalletsFacet
        );
        expect(interfaceToAbi("ProtocolsV2Interface", "songbird")).toEqual(songbird.interfaceAbis.ProtocolsV2Interface);
        expect(interfaceToAbi("RandomNumberV2Interface", "songbird")).toEqual(
            songbird.interfaceAbis.RandomNumberV2Interface
        );
        expect(interfaceToAbi("RedemptionRequestInfo", "songbird")).toEqual(
            songbird.interfaceAbis.RedemptionRequestInfo
        );
        expect(interfaceToAbi("RedemptionTicketInfo", "songbird")).toEqual(songbird.interfaceAbis.RedemptionTicketInfo);
        expect(interfaceToAbi("RewardsV2Interface", "songbird")).toEqual(songbird.interfaceAbis.RewardsV2Interface);
        expect(interfaceToAbi("TestFtsoV2Interface", "songbird")).toEqual(songbird.interfaceAbis.TestFtsoV2Interface);

        expect(songbird.interfaceToAbi("AgentInfo")).toEqual(songbird.interfaceAbis.AgentInfo);
        expect(songbird.interfaceToAbi("AgentSettings")).toEqual(songbird.interfaceAbis.AgentSettings);
        expect(songbird.interfaceToAbi("AggregatorV3Interface")).toEqual(songbird.interfaceAbis.AggregatorV3Interface);
        expect(songbird.interfaceToAbi("AssetManagerSettings")).toEqual(songbird.interfaceAbis.AssetManagerSettings);
        expect(songbird.interfaceToAbi("AvailableAgentInfo")).toEqual(songbird.interfaceAbis.AvailableAgentInfo);
        expect(songbird.interfaceToAbi("CollateralReservationInfo")).toEqual(
            songbird.interfaceAbis.CollateralReservationInfo
        );
        expect(songbird.interfaceToAbi("CollateralType")).toEqual(songbird.interfaceAbis.CollateralType);
        expect(songbird.interfaceToAbi("ContractRegistry")).toEqual(songbird.interfaceAbis.ContractRegistry);
        expect(songbird.interfaceToAbi("EmergencyPause")).toEqual(songbird.interfaceAbis.EmergencyPause);
        expect(songbird.interfaceToAbi("FtsoV2Interface")).toEqual(songbird.interfaceAbis.FtsoV2Interface);
        expect(songbird.interfaceToAbi("IAddressUpdatable")).toEqual(songbird.interfaceAbis.IAddressUpdatable);
        expect(songbird.interfaceToAbi("IAddressValidator")).toEqual(songbird.interfaceAbis.IAddressValidator);
        expect(songbird.interfaceToAbi("IAddressValidity")).toEqual(songbird.interfaceAbis.IAddressValidity);
        expect(songbird.interfaceToAbi("IAddressValidityVerification")).toEqual(
            songbird.interfaceAbis.IAddressValidityVerification
        );
        expect(songbird.interfaceToAbi("IAgentAlwaysAllowedMinters")).toEqual(
            songbird.interfaceAbis.IAgentAlwaysAllowedMinters
        );
        expect(songbird.interfaceToAbi("IAgentOwnerRegistry")).toEqual(songbird.interfaceAbis.IAgentOwnerRegistry);
        expect(songbird.interfaceToAbi("IAgentPing")).toEqual(songbird.interfaceAbis.IAgentPing);
        expect(songbird.interfaceToAbi("IAgentVaultsFacet")).toEqual(songbird.interfaceAbis.IAgentVaultsFacet);
        expect(songbird.interfaceToAbi("IAssetManager")).toEqual(songbird.interfaceAbis.IAssetManager);
        expect(songbird.interfaceToAbi("IAssetManagerAgents")).toEqual(songbird.interfaceAbis.IAssetManagerAgents);
        expect(songbird.interfaceToAbi("IAssetManagerController")).toEqual(
            songbird.interfaceAbis.IAssetManagerController
        );
        expect(songbird.interfaceToAbi("IAssetManagerEvents")).toEqual(songbird.interfaceAbis.IAssetManagerEvents);
        expect(songbird.interfaceToAbi("IAssetManagerInfo")).toEqual(songbird.interfaceAbis.IAssetManagerInfo);
        expect(songbird.interfaceToAbi("IAssetManagerLiquidation")).toEqual(
            songbird.interfaceAbis.IAssetManagerLiquidation
        );
        expect(songbird.interfaceToAbi("IAssetManagerMinting")).toEqual(songbird.interfaceAbis.IAssetManagerMinting);
        expect(songbird.interfaceToAbi("IAssetManagerRedemption")).toEqual(
            songbird.interfaceAbis.IAssetManagerRedemption
        );
        expect(songbird.interfaceToAbi("IBalanceDecreasingTransaction")).toEqual(
            songbird.interfaceAbis.IBalanceDecreasingTransaction
        );
        expect(songbird.interfaceToAbi("IBalanceDecreasingTransactionVerification")).toEqual(
            songbird.interfaceAbis.IBalanceDecreasingTransactionVerification
        );
        expect(songbird.interfaceToAbi("IBridgeRoutesFacet")).toEqual(songbird.interfaceAbis.IBridgeRoutesFacet);
        expect(songbird.interfaceToAbi("IBridgingSubaccount")).toEqual(songbird.interfaceAbis.IBridgingSubaccount);
        expect(songbird.interfaceToAbi("ICChainStake")).toEqual(songbird.interfaceAbis.ICChainStake);
        expect(songbird.interfaceToAbi("ICChainVotePower")).toEqual(songbird.interfaceAbis.ICChainVotePower);
        expect(songbird.interfaceToAbi("IClaimSetupManager")).toEqual(songbird.interfaceAbis.IClaimSetupManager);
        expect(songbird.interfaceToAbi("ICollateralizable")).toEqual(songbird.interfaceAbis.ICollateralizable);
        expect(songbird.interfaceToAbi("IComposeReceiverAccountBase")).toEqual(
            songbird.interfaceAbis.IComposeReceiverAccountBase
        );
        expect(songbird.interfaceToAbi("IComposeTransportFacet")).toEqual(
            songbird.interfaceAbis.IComposeTransportFacet
        );
        expect(songbird.interfaceToAbi("IConfirmedBlockHeightExists")).toEqual(
            songbird.interfaceAbis.IConfirmedBlockHeightExists
        );
        expect(songbird.interfaceToAbi("IConfirmedBlockHeightExistsVerification")).toEqual(
            songbird.interfaceAbis.IConfirmedBlockHeightExistsVerification
        );
        expect(songbird.interfaceToAbi("IControlledAccount")).toEqual(songbird.interfaceAbis.IControlledAccount);
        expect(songbird.interfaceToAbi("ICoreVaultClient")).toEqual(songbird.interfaceAbis.ICoreVaultClient);
        expect(songbird.interfaceToAbi("ICoreVaultClientSettings")).toEqual(
            songbird.interfaceAbis.ICoreVaultClientSettings
        );
        expect(songbird.interfaceToAbi("ICoreVaultManager")).toEqual(songbird.interfaceAbis.ICoreVaultManager);
        expect(songbird.interfaceToAbi("IDelegationAccount")).toEqual(songbird.interfaceAbis.IDelegationAccount);
        expect(songbird.interfaceToAbi("IDiamond")).toEqual(songbird.interfaceAbis.IDiamond);
        expect(songbird.interfaceToAbi("IDiamondCut")).toEqual(songbird.interfaceAbis.IDiamondCut);
        expect(songbird.interfaceToAbi("IDiamondGovernance")).toEqual(songbird.interfaceAbis.IDiamondGovernance);
        expect(songbird.interfaceToAbi("IDiamondLoupe")).toEqual(songbird.interfaceAbis.IDiamondLoupe);
        expect(songbird.interfaceToAbi("IDirectMinting")).toEqual(songbird.interfaceAbis.IDirectMinting);
        expect(songbird.interfaceToAbi("IDirectMintingSettings")).toEqual(
            songbird.interfaceAbis.IDirectMintingSettings
        );
        expect(songbird.interfaceToAbi("IERC165")).toEqual(songbird.interfaceAbis.IERC165);
        expect(songbird.interfaceToAbi("IERC173")).toEqual(songbird.interfaceAbis.IERC173);
        expect(songbird.interfaceToAbi("IEVMTransaction")).toEqual(songbird.interfaceAbis.IEVMTransaction);
        expect(songbird.interfaceToAbi("IEVMTransactionVerification")).toEqual(
            songbird.interfaceAbis.IEVMTransactionVerification
        );
        expect(songbird.interfaceToAbi("IEntityManager")).toEqual(songbird.interfaceAbis.IEntityManager);
        expect(songbird.interfaceToAbi("IExecutorsFacet")).toEqual(songbird.interfaceAbis.IExecutorsFacet);
        expect(songbird.interfaceToAbi("IExtensionGovernance")).toEqual(songbird.interfaceAbis.IExtensionGovernance);
        expect(songbird.interfaceToAbi("IExtensionManager")).toEqual(songbird.interfaceAbis.IExtensionManager);
        expect(songbird.interfaceToAbi("IExternalAddresses")).toEqual(songbird.interfaceAbis.IExternalAddresses);
        expect(songbird.interfaceToAbi("IExternalNetwork")).toEqual(songbird.interfaceAbis.IExternalNetwork);
        expect(songbird.interfaceToAbi("IFAsset")).toEqual(songbird.interfaceAbis.IFAsset);
        expect(songbird.interfaceToAbi("IFAssetRedeemComposer")).toEqual(songbird.interfaceAbis.IFAssetRedeemComposer);
        expect(songbird.interfaceToAbi("IFAssetRedeemerAccount")).toEqual(
            songbird.interfaceAbis.IFAssetRedeemerAccount
        );
        expect(songbird.interfaceToAbi("IFastUpdateIncentiveManager")).toEqual(
            songbird.interfaceAbis.IFastUpdateIncentiveManager
        );
        expect(songbird.interfaceToAbi("IFastUpdater")).toEqual(songbird.interfaceAbis.IFastUpdater);
        expect(songbird.interfaceToAbi("IFastUpdatesConfiguration")).toEqual(
            songbird.interfaceAbis.IFastUpdatesConfiguration
        );
        expect(songbird.interfaceToAbi("IFdc2Hub")).toEqual(songbird.interfaceAbis.IFdc2Hub);
        expect(songbird.interfaceToAbi("IFdc2InflationConfigurations")).toEqual(
            songbird.interfaceAbis.IFdc2InflationConfigurations
        );
        expect(songbird.interfaceToAbi("IFdc2RequestFeeConfigurations")).toEqual(
            songbird.interfaceAbis.IFdc2RequestFeeConfigurations
        );
        expect(songbird.interfaceToAbi("IFdc2RewardOffersManager")).toEqual(
            songbird.interfaceAbis.IFdc2RewardOffersManager
        );
        expect(songbird.interfaceToAbi("IFdc2Verification")).toEqual(songbird.interfaceAbis.IFdc2Verification);
        expect(songbird.interfaceToAbi("IFdcHub")).toEqual(songbird.interfaceAbis.IFdcHub);
        expect(songbird.interfaceToAbi("IFdcInflationConfigurations")).toEqual(
            songbird.interfaceAbis.IFdcInflationConfigurations
        );
        expect(songbird.interfaceToAbi("IFdcRequestFeeConfigurations")).toEqual(
            songbird.interfaceAbis.IFdcRequestFeeConfigurations
        );
        expect(songbird.interfaceToAbi("IFdcVerification")).toEqual(songbird.interfaceAbis.IFdcVerification);
        expect(songbird.interfaceToAbi("IFeeCalculator")).toEqual(songbird.interfaceAbis.IFeeCalculator);
        expect(songbird.interfaceToAbi("IFlareAssetRegistry")).toEqual(songbird.interfaceAbis.IFlareAssetRegistry);
        expect(songbird.interfaceToAbi("IFlareContractRegistry")).toEqual(
            songbird.interfaceAbis.IFlareContractRegistry
        );
        expect(songbird.interfaceToAbi("IFlareDaemonize")).toEqual(songbird.interfaceAbis.IFlareDaemonize);
        expect(songbird.interfaceToAbi("IFlareGovernance")).toEqual(songbird.interfaceAbis.IFlareGovernance);
        expect(songbird.interfaceToAbi("IFlareSystemsCalculator")).toEqual(
            songbird.interfaceAbis.IFlareSystemsCalculator
        );
        expect(songbird.interfaceToAbi("IFlareSystemsManager")).toEqual(songbird.interfaceAbis.IFlareSystemsManager);
        expect(songbird.interfaceToAbi("IFlareTeeManager")).toEqual(songbird.interfaceAbis.IFlareTeeManager);
        expect(songbird.interfaceToAbi("IFlareTeeManagerAdmin")).toEqual(songbird.interfaceAbis.IFlareTeeManagerAdmin);
        expect(songbird.interfaceToAbi("IFlareTeeManagerMachines")).toEqual(
            songbird.interfaceAbis.IFlareTeeManagerMachines
        );
        expect(songbird.interfaceToAbi("IFlareTeeManagerOperations")).toEqual(
            songbird.interfaceAbis.IFlareTeeManagerOperations
        );
        expect(songbird.interfaceToAbi("IFlareTeeManagerWalletKeys")).toEqual(
            songbird.interfaceAbis.IFlareTeeManagerWalletKeys
        );
        expect(songbird.interfaceToAbi("IFlareTeeManagerWallets")).toEqual(
            songbird.interfaceAbis.IFlareTeeManagerWallets
        );
        expect(songbird.interfaceToAbi("IForbiddenAddressList")).toEqual(songbird.interfaceAbis.IForbiddenAddressList);
        expect(songbird.interfaceToAbi("IFtso")).toEqual(songbird.interfaceAbis.IFtso);
        expect(songbird.interfaceToAbi("IFtsoFeedDecimals")).toEqual(songbird.interfaceAbis.IFtsoFeedDecimals);
        expect(songbird.interfaceToAbi("IFtsoFeedIdConverter")).toEqual(songbird.interfaceAbis.IFtsoFeedIdConverter);
        expect(songbird.interfaceToAbi("IFtsoFeedPublisher")).toEqual(songbird.interfaceAbis.IFtsoFeedPublisher);
        expect(songbird.interfaceToAbi("IFtsoGenesis")).toEqual(songbird.interfaceAbis.IFtsoGenesis);
        expect(songbird.interfaceToAbi("IFtsoInflationConfigurations")).toEqual(
            songbird.interfaceAbis.IFtsoInflationConfigurations
        );
        expect(songbird.interfaceToAbi("IFtsoManager")).toEqual(songbird.interfaceAbis.IFtsoManager);
        expect(songbird.interfaceToAbi("IFtsoManagerGenesis")).toEqual(songbird.interfaceAbis.IFtsoManagerGenesis);
        expect(songbird.interfaceToAbi("IFtsoRegistry")).toEqual(songbird.interfaceAbis.IFtsoRegistry);
        expect(songbird.interfaceToAbi("IFtsoRegistryGenesis")).toEqual(songbird.interfaceAbis.IFtsoRegistryGenesis);
        expect(songbird.interfaceToAbi("IFtsoRewardManager")).toEqual(songbird.interfaceAbis.IFtsoRewardManager);
        expect(songbird.interfaceToAbi("IFtsoRewardOffersManager")).toEqual(
            songbird.interfaceAbis.IFtsoRewardOffersManager
        );
        expect(songbird.interfaceToAbi("IGenericRewardManager")).toEqual(songbird.interfaceAbis.IGenericRewardManager);
        expect(songbird.interfaceToAbi("IGovernanceSettings")).toEqual(songbird.interfaceAbis.IGovernanceSettings);
        expect(songbird.interfaceToAbi("IGovernanceVotePower")).toEqual(songbird.interfaceAbis.IGovernanceVotePower);
        expect(songbird.interfaceToAbi("IGovernor")).toEqual(songbird.interfaceAbis.IGovernor);
        expect(songbird.interfaceToAbi("IIAddressUpdatable")).toEqual(songbird.interfaceAbis.IIAddressUpdatable);
        expect(songbird.interfaceToAbi("IIAddressUpdater")).toEqual(songbird.interfaceAbis.IIAddressUpdater);
        expect(songbird.interfaceToAbi("IIClaimSetupManager")).toEqual(songbird.interfaceAbis.IIClaimSetupManager);
        expect(songbird.interfaceToAbi("IICleanable")).toEqual(songbird.interfaceAbis.IICleanable);
        expect(songbird.interfaceToAbi("IICleanupBlockNumberManager")).toEqual(
            songbird.interfaceAbis.IICleanupBlockNumberManager
        );
        expect(songbird.interfaceToAbi("IICustomFeed")).toEqual(songbird.interfaceAbis.IICustomFeed);
        expect(songbird.interfaceToAbi("IIERC20WithMetadata")).toEqual(songbird.interfaceAbis.IIERC20WithMetadata);
        expect(songbird.interfaceToAbi("IIEntityManager")).toEqual(songbird.interfaceAbis.IIEntityManager);
        expect(songbird.interfaceToAbi("IIFastUpdaterView")).toEqual(songbird.interfaceAbis.IIFastUpdaterView);
        expect(songbird.interfaceToAbi("IIFlareAssetRegistry")).toEqual(songbird.interfaceAbis.IIFlareAssetRegistry);
        expect(songbird.interfaceToAbi("IIFlareAssetRegistryProvider")).toEqual(
            songbird.interfaceAbis.IIFlareAssetRegistryProvider
        );
        expect(songbird.interfaceToAbi("IIFlareGovernance")).toEqual(songbird.interfaceAbis.IIFlareGovernance);
        expect(songbird.interfaceToAbi("IIFlareSystemsCalculator")).toEqual(
            songbird.interfaceAbis.IIFlareSystemsCalculator
        );
        expect(songbird.interfaceToAbi("IIFlareSystemsManager")).toEqual(songbird.interfaceAbis.IIFlareSystemsManager);
        expect(songbird.interfaceToAbi("IIFtso")).toEqual(songbird.interfaceAbis.IIFtso);
        expect(songbird.interfaceToAbi("IIFtsoFeedPublisher")).toEqual(songbird.interfaceAbis.IIFtsoFeedPublisher);
        expect(songbird.interfaceToAbi("IIFtsoManager")).toEqual(songbird.interfaceAbis.IIFtsoManager);
        expect(songbird.interfaceToAbi("IIFtsoManagerProxy")).toEqual(songbird.interfaceAbis.IIFtsoManagerProxy);
        expect(songbird.interfaceToAbi("IIFtsoManagerV1")).toEqual(songbird.interfaceAbis.IIFtsoManagerV1);
        expect(songbird.interfaceToAbi("IIFtsoRegistry")).toEqual(songbird.interfaceAbis.IIFtsoRegistry);
        expect(songbird.interfaceToAbi("IIFtsoRegistryV1")).toEqual(songbird.interfaceAbis.IIFtsoRegistryV1);
        expect(songbird.interfaceToAbi("IIFtsoRewardManager")).toEqual(songbird.interfaceAbis.IIFtsoRewardManager);
        expect(songbird.interfaceToAbi("IIGovernanceVotePower")).toEqual(songbird.interfaceAbis.IIGovernanceVotePower);
        expect(songbird.interfaceToAbi("IIGovernorProposer")).toEqual(songbird.interfaceAbis.IIGovernorProposer);
        expect(songbird.interfaceToAbi("IIInflationAllocation")).toEqual(songbird.interfaceAbis.IIInflationAllocation);
        expect(songbird.interfaceToAbi("IIInflationReceiver")).toEqual(songbird.interfaceAbis.IIInflationReceiver);
        expect(songbird.interfaceToAbi("IIInflationReceiverV1")).toEqual(songbird.interfaceAbis.IIInflationReceiverV1);
        expect(songbird.interfaceToAbi("IIInflationV1")).toEqual(songbird.interfaceAbis.IIInflationV1);
        expect(songbird.interfaceToAbi("IINodePossessionVerifier")).toEqual(
            songbird.interfaceAbis.IINodePossessionVerifier
        );
        expect(songbird.interfaceToAbi("IIPollingFoundation")).toEqual(songbird.interfaceAbis.IIPollingFoundation);
        expect(songbird.interfaceToAbi("IIPollingManagementGroup")).toEqual(
            songbird.interfaceAbis.IIPollingManagementGroup
        );
        expect(songbird.interfaceToAbi("IIPreInflationCalculation")).toEqual(
            songbird.interfaceAbis.IIPreInflationCalculation
        );
        expect(songbird.interfaceToAbi("IIPriceSubmitter")).toEqual(songbird.interfaceAbis.IIPriceSubmitter);
        expect(songbird.interfaceToAbi("IIPublicKeyVerifier")).toEqual(songbird.interfaceAbis.IIPublicKeyVerifier);
        expect(songbird.interfaceToAbi("IIRandomProvider")).toEqual(songbird.interfaceAbis.IIRandomProvider);
        expect(songbird.interfaceToAbi("IIRelay")).toEqual(songbird.interfaceAbis.IIRelay);
        expect(songbird.interfaceToAbi("IIRewardEpochSwitchoverTrigger")).toEqual(
            songbird.interfaceAbis.IIRewardEpochSwitchoverTrigger
        );
        expect(songbird.interfaceToAbi("IIRewardManager")).toEqual(songbird.interfaceAbis.IIRewardManager);
        expect(songbird.interfaceToAbi("IISubmission")).toEqual(songbird.interfaceAbis.IISubmission);
        expect(songbird.interfaceToAbi("IISupply")).toEqual(songbird.interfaceAbis.IISupply);
        expect(songbird.interfaceToAbi("IITokenPool")).toEqual(songbird.interfaceAbis.IITokenPool);
        expect(songbird.interfaceToAbi("IIVPContract")).toEqual(songbird.interfaceAbis.IIVPContract);
        expect(songbird.interfaceToAbi("IIVPToken")).toEqual(songbird.interfaceAbis.IIVPToken);
        expect(songbird.interfaceToAbi("IIVoterRegistrationTrigger")).toEqual(
            songbird.interfaceAbis.IIVoterRegistrationTrigger
        );
        expect(songbird.interfaceToAbi("IIVoterRegistry")).toEqual(songbird.interfaceAbis.IIVoterRegistry);
        expect(songbird.interfaceToAbi("IIVoterWhitelister")).toEqual(songbird.interfaceAbis.IIVoterWhitelister);
        expect(songbird.interfaceToAbi("IIncreaseManager")).toEqual(songbird.interfaceAbis.IIncreaseManager);
        expect(songbird.interfaceToAbi("IInflationGenesis")).toEqual(songbird.interfaceAbis.IInflationGenesis);
        expect(songbird.interfaceToAbi("IInstructionFeesFacet")).toEqual(songbird.interfaceAbis.IInstructionFeesFacet);
        expect(songbird.interfaceToAbi("IInstructions")).toEqual(songbird.interfaceAbis.IInstructions);
        expect(songbird.interfaceToAbi("IInstructionsFacet")).toEqual(songbird.interfaceAbis.IInstructionsFacet);
        expect(songbird.interfaceToAbi("ILoanSubaccount")).toEqual(songbird.interfaceAbis.ILoanSubaccount);
        expect(songbird.interfaceToAbi("IMachineEmergencyPause")).toEqual(
            songbird.interfaceAbis.IMachineEmergencyPause
        );
        expect(songbird.interfaceToAbi("IMachineManager")).toEqual(songbird.interfaceAbis.IMachineManager);
        expect(songbird.interfaceToAbi("IMachinePathManager")).toEqual(songbird.interfaceAbis.IMachinePathManager);
        expect(songbird.interfaceToAbi("IMasterAccountController")).toEqual(
            songbird.interfaceAbis.IMasterAccountController
        );
        expect(songbird.interfaceToAbi("IMemoInstructionsFacet")).toEqual(
            songbird.interfaceAbis.IMemoInstructionsFacet
        );
        expect(songbird.interfaceToAbi("IMintingTagManager")).toEqual(songbird.interfaceAbis.IMintingTagManager);
        expect(songbird.interfaceToAbi("IMorpho")).toEqual(songbird.interfaceAbis.IMorpho);
        expect(songbird.interfaceToAbi("IMorphoLoanMarketsFacet")).toEqual(
            songbird.interfaceAbis.IMorphoLoanMarketsFacet
        );
        expect(songbird.interfaceToAbi("IMorphoLoanSubaccountRemote")).toEqual(
            songbird.interfaceAbis.IMorphoLoanSubaccountRemote
        );
        expect(songbird.interfaceToAbi("IOperationFees")).toEqual(songbird.interfaceAbis.IOperationFees);
        expect(songbird.interfaceToAbi("IOwnableWithTimelock")).toEqual(songbird.interfaceAbis.IOwnableWithTimelock);
        expect(songbird.interfaceToAbi("IOwnerAllowlist")).toEqual(songbird.interfaceAbis.IOwnerAllowlist);
        expect(songbird.interfaceToAbi("IPMWFeeProof")).toEqual(songbird.interfaceAbis.IPMWFeeProof);
        expect(songbird.interfaceToAbi("IPMWMultisigAccountConfigured")).toEqual(
            songbird.interfaceAbis.IPMWMultisigAccountConfigured
        );
        expect(songbird.interfaceToAbi("IPMWMultisigUtxoConfigured")).toEqual(
            songbird.interfaceAbis.IPMWMultisigUtxoConfigured
        );
        expect(songbird.interfaceToAbi("IPMWPaymentStatus")).toEqual(songbird.interfaceAbis.IPMWPaymentStatus);
        expect(songbird.interfaceToAbi("IPauseFacet")).toEqual(songbird.interfaceAbis.IPauseFacet);
        expect(songbird.interfaceToAbi("IPayment")).toEqual(songbird.interfaceAbis.IPayment);
        expect(songbird.interfaceToAbi("IPaymentProofsFacet")).toEqual(songbird.interfaceAbis.IPaymentProofsFacet);
        expect(songbird.interfaceToAbi("IPaymentVerification")).toEqual(songbird.interfaceAbis.IPaymentVerification);
        expect(songbird.interfaceToAbi("IPersonalAccount")).toEqual(songbird.interfaceAbis.IPersonalAccount);
        expect(songbird.interfaceToAbi("IPersonalAccountBase")).toEqual(songbird.interfaceAbis.IPersonalAccountBase);
        expect(songbird.interfaceToAbi("IPersonalAccountRemote")).toEqual(
            songbird.interfaceAbis.IPersonalAccountRemote
        );
        expect(songbird.interfaceToAbi("IPersonalAccountsFacet")).toEqual(
            songbird.interfaceAbis.IPersonalAccountsFacet
        );
        expect(songbird.interfaceToAbi("IPollingFtso")).toEqual(songbird.interfaceAbis.IPollingFtso);
        expect(songbird.interfaceToAbi("IPollingManagementGroup")).toEqual(
            songbird.interfaceAbis.IPollingManagementGroup
        );
        expect(songbird.interfaceToAbi("IPriceSubmitter")).toEqual(songbird.interfaceAbis.IPriceSubmitter);
        expect(songbird.interfaceToAbi("IRNat")).toEqual(songbird.interfaceAbis.IRNat);
        expect(songbird.interfaceToAbi("IRNatAccount")).toEqual(songbird.interfaceAbis.IRNatAccount);
        expect(songbird.interfaceToAbi("IRandomProvider")).toEqual(songbird.interfaceAbis.IRandomProvider);
        expect(songbird.interfaceToAbi("IReaderFacet")).toEqual(songbird.interfaceAbis.IReaderFacet);
        expect(songbird.interfaceToAbi("IRedeemExtended")).toEqual(songbird.interfaceAbis.IRedeemExtended);
        expect(songbird.interfaceToAbi("IRedeemExtendedSettings")).toEqual(
            songbird.interfaceAbis.IRedeemExtendedSettings
        );
        expect(songbird.interfaceToAbi("IRedeemingSubaccount")).toEqual(songbird.interfaceAbis.IRedeemingSubaccount);
        expect(songbird.interfaceToAbi("IRedemptionTimeExtension")).toEqual(
            songbird.interfaceAbis.IRedemptionTimeExtension
        );
        expect(songbird.interfaceToAbi("IReferencedPaymentNonexistence")).toEqual(
            songbird.interfaceAbis.IReferencedPaymentNonexistence
        );
        expect(songbird.interfaceToAbi("IReferencedPaymentNonexistenceVerification")).toEqual(
            songbird.interfaceAbis.IReferencedPaymentNonexistenceVerification
        );
        expect(songbird.interfaceToAbi("IRelay")).toEqual(songbird.interfaceAbis.IRelay);
        expect(songbird.interfaceToAbi("IRewardManager")).toEqual(songbird.interfaceAbis.IRewardManager);
        expect(songbird.interfaceToAbi("ISafeMinimal")).toEqual(songbird.interfaceAbis.ISafeMinimal);
        expect(songbird.interfaceToAbi("ISubaccount")).toEqual(songbird.interfaceAbis.ISubaccount);
        expect(songbird.interfaceToAbi("ISubaccountsFacet")).toEqual(songbird.interfaceAbis.ISubaccountsFacet);
        expect(songbird.interfaceToAbi("ISubmission")).toEqual(songbird.interfaceAbis.ISubmission);
        expect(songbird.interfaceToAbi("ITeeAvailabilityCheck")).toEqual(songbird.interfaceAbis.ITeeAvailabilityCheck);
        expect(songbird.interfaceToAbi("ITeeCommonErrors")).toEqual(songbird.interfaceAbis.ITeeCommonErrors);
        expect(songbird.interfaceToAbi("ITeeExtensionStateVerifier")).toEqual(
            songbird.interfaceAbis.ITeeExtensionStateVerifier
        );
        expect(songbird.interfaceToAbi("ITeePayments")).toEqual(songbird.interfaceAbis.ITeePayments);
        expect(songbird.interfaceToAbi("ITeePaymentsBase")).toEqual(songbird.interfaceAbis.ITeePaymentsBase);
        expect(songbird.interfaceToAbi("ITeePaymentsConfigVerifier")).toEqual(
            songbird.interfaceAbis.ITeePaymentsConfigVerifier
        );
        expect(songbird.interfaceToAbi("ITeePaymentsFeeScheduleManager")).toEqual(
            songbird.interfaceAbis.ITeePaymentsFeeScheduleManager
        );
        expect(songbird.interfaceToAbi("ITeePaymentsModel")).toEqual(songbird.interfaceAbis.ITeePaymentsModel);
        expect(songbird.interfaceToAbi("ITeePaymentsRegistry")).toEqual(songbird.interfaceAbis.ITeePaymentsRegistry);
        expect(songbird.interfaceToAbi("ITeePaymentsUtxo")).toEqual(songbird.interfaceAbis.ITeePaymentsUtxo);
        expect(songbird.interfaceToAbi("ITeeRewardOffersManager")).toEqual(
            songbird.interfaceAbis.ITeeRewardOffersManager
        );
        expect(songbird.interfaceToAbi("ITimelockFacet")).toEqual(songbird.interfaceAbis.ITimelockFacet);
        expect(songbird.interfaceToAbi("ITypeTemplate")).toEqual(songbird.interfaceAbis.ITypeTemplate);
        expect(songbird.interfaceToAbi("ITypeTemplateVerification")).toEqual(
            songbird.interfaceAbis.ITypeTemplateVerification
        );
        expect(songbird.interfaceToAbi("IUpdateValidators")).toEqual(songbird.interfaceAbis.IUpdateValidators);
        expect(songbird.interfaceToAbi("IVPContractEvents")).toEqual(songbird.interfaceAbis.IVPContractEvents);
        expect(songbird.interfaceToAbi("IVPToken")).toEqual(songbird.interfaceAbis.IVPToken);
        expect(songbird.interfaceToAbi("IValidatorRewardOffersManager")).toEqual(
            songbird.interfaceAbis.IValidatorRewardOffersManager
        );
        expect(songbird.interfaceToAbi("IVaultsFacet")).toEqual(songbird.interfaceAbis.IVaultsFacet);
        expect(songbird.interfaceToAbi("IVerification")).toEqual(songbird.interfaceAbis.IVerification);
        expect(songbird.interfaceToAbi("IVoterPreRegistry")).toEqual(songbird.interfaceAbis.IVoterPreRegistry);
        expect(songbird.interfaceToAbi("IVoterRegistry")).toEqual(songbird.interfaceAbis.IVoterRegistry);
        expect(songbird.interfaceToAbi("IVoterWhitelister")).toEqual(songbird.interfaceAbis.IVoterWhitelister);
        expect(songbird.interfaceToAbi("IVrf")).toEqual(songbird.interfaceAbis.IVrf);
        expect(songbird.interfaceToAbi("IVrfVerifier")).toEqual(songbird.interfaceAbis.IVrfVerifier);
        expect(songbird.interfaceToAbi("IWNat")).toEqual(songbird.interfaceAbis.IWNat);
        expect(songbird.interfaceToAbi("IWNatDelegationFee")).toEqual(songbird.interfaceAbis.IWNatDelegationFee);
        expect(songbird.interfaceToAbi("IWalletBackupManager")).toEqual(songbird.interfaceAbis.IWalletBackupManager);
        expect(songbird.interfaceToAbi("IWalletKeyManager")).toEqual(songbird.interfaceAbis.IWalletKeyManager);
        expect(songbird.interfaceToAbi("IWalletManager")).toEqual(songbird.interfaceAbis.IWalletManager);
        expect(songbird.interfaceToAbi("IWalletProjectManager")).toEqual(songbird.interfaceAbis.IWalletProjectManager);
        expect(songbird.interfaceToAbi("IWalletProjectPause")).toEqual(songbird.interfaceAbis.IWalletProjectPause);
        expect(songbird.interfaceToAbi("IWeb2Json")).toEqual(songbird.interfaceAbis.IWeb2Json);
        expect(songbird.interfaceToAbi("IWeb2JsonVerification")).toEqual(songbird.interfaceAbis.IWeb2JsonVerification);
        expect(songbird.interfaceToAbi("IXRPPayment")).toEqual(songbird.interfaceAbis.IXRPPayment);
        expect(songbird.interfaceToAbi("IXRPPaymentNonexistence")).toEqual(
            songbird.interfaceAbis.IXRPPaymentNonexistence
        );
        expect(songbird.interfaceToAbi("IXRPPaymentNonexistenceVerification")).toEqual(
            songbird.interfaceAbis.IXRPPaymentNonexistenceVerification
        );
        expect(songbird.interfaceToAbi("IXRPPaymentVerification")).toEqual(
            songbird.interfaceAbis.IXRPPaymentVerification
        );
        expect(songbird.interfaceToAbi("IXrplProviderWalletsFacet")).toEqual(
            songbird.interfaceAbis.IXrplProviderWalletsFacet
        );
        expect(songbird.interfaceToAbi("ProtocolsV2Interface")).toEqual(songbird.interfaceAbis.ProtocolsV2Interface);
        expect(songbird.interfaceToAbi("RandomNumberV2Interface")).toEqual(
            songbird.interfaceAbis.RandomNumberV2Interface
        );
        expect(songbird.interfaceToAbi("RedemptionRequestInfo")).toEqual(songbird.interfaceAbis.RedemptionRequestInfo);
        expect(songbird.interfaceToAbi("RedemptionTicketInfo")).toEqual(songbird.interfaceAbis.RedemptionTicketInfo);
        expect(songbird.interfaceToAbi("RewardsV2Interface")).toEqual(songbird.interfaceAbis.RewardsV2Interface);
        expect(songbird.interfaceToAbi("TestFtsoV2Interface")).toEqual(songbird.interfaceAbis.TestFtsoV2Interface);
    });
});

// This file was generated automatically. Do not edit manually.
