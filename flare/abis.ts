import AgentInfo from "./artifacts/contracts/data/AgentInfo.sol/AgentInfo.json";
import AgentSettings from "./artifacts/contracts/data/AgentSettings.sol/AgentSettings.json";
import AggregatorV3Interface from "./artifacts/contracts/adapters/interfaces/AggregatorV3Interface.sol/AggregatorV3Interface.json";
import AssetManagerSettings from "./artifacts/contracts/data/AssetManagerSettings.sol/AssetManagerSettings.json";
import AvailableAgentInfo from "./artifacts/contracts/data/AvailableAgentInfo.sol/AvailableAgentInfo.json";
import CollateralReservationInfo from "./artifacts/contracts/data/CollateralReservationInfo.sol/CollateralReservationInfo.json";
import CollateralType from "./artifacts/contracts/data/CollateralType.sol/CollateralType.json";
import ContractRegistry from "./artifacts/contracts/ContractRegistry.sol/ContractRegistry.json";
import EmergencyPause from "./artifacts/contracts/data/EmergencyPause.sol/EmergencyPause.json";
import FtsoV2Interface from "./artifacts/contracts/FtsoV2Interface.sol/FtsoV2Interface.json";
import IAddressBinder from "./artifacts/contracts/IAddressBinder.sol/IAddressBinder.json";
import IAddressUpdatable from "./artifacts/contracts/IAddressUpdatable.sol/IAddressUpdatable.json";
import IAddressValidator from "./artifacts/contracts/IAddressValidator.sol/IAddressValidator.json";
import IAddressValidity from "./artifacts/contracts/IAddressValidity.sol/IAddressValidity.json";
import IAddressValidityVerification from "./artifacts/contracts/IAddressValidityVerification.sol/IAddressValidityVerification.json";
import IAgentAlwaysAllowedMinters from "./artifacts/contracts/IAgentAlwaysAllowedMinters.sol/IAgentAlwaysAllowedMinters.json";
import IAgentOwnerRegistry from "./artifacts/contracts/IAgentOwnerRegistry.sol/IAgentOwnerRegistry.json";
import IAgentPing from "./artifacts/contracts/IAgentPing.sol/IAgentPing.json";
import IAgentVaultsFacet from "./artifacts/contracts/IAgentVaultsFacet.sol/IAgentVaultsFacet.json";
import IAssetManager from "./artifacts/contracts/IAssetManager.sol/IAssetManager.json";
import IAssetManagerAgents from "./artifacts/contracts/IAssetManagerAgents.sol/IAssetManagerAgents.json";
import IAssetManagerController from "./artifacts/contracts/IAssetManagerController.sol/IAssetManagerController.json";
import IAssetManagerEvents from "./artifacts/contracts/IAssetManagerEvents.sol/IAssetManagerEvents.json";
import IAssetManagerInfo from "./artifacts/contracts/IAssetManagerInfo.sol/IAssetManagerInfo.json";
import IAssetManagerLiquidation from "./artifacts/contracts/IAssetManagerLiquidation.sol/IAssetManagerLiquidation.json";
import IAssetManagerMinting from "./artifacts/contracts/IAssetManagerMinting.sol/IAssetManagerMinting.json";
import IAssetManagerRedemption from "./artifacts/contracts/IAssetManagerRedemption.sol/IAssetManagerRedemption.json";
import IBalanceDecreasingTransaction from "./artifacts/contracts/IBalanceDecreasingTransaction.sol/IBalanceDecreasingTransaction.json";
import IBalanceDecreasingTransactionVerification from "./artifacts/contracts/IBalanceDecreasingTransactionVerification.sol/IBalanceDecreasingTransactionVerification.json";
import IBridgeRoutesFacet from "./artifacts/contracts/IBridgeRoutesFacet.sol/IBridgeRoutesFacet.json";
import IBridgingSubaccount from "./artifacts/contracts/IBridgingSubaccount.sol/IBridgingSubaccount.json";
import ICChainStake from "./artifacts/contracts/ICChainStake.sol/ICChainStake.json";
import ICChainVotePower from "./artifacts/contracts/ICChainVotePower.sol/ICChainVotePower.json";
import IClaimSetupManager from "./artifacts/contracts/IClaimSetupManager.sol/IClaimSetupManager.json";
import ICollateralizable from "./artifacts/contracts/mockXAsset/interfaces/ICollateralizable.sol/ICollateralizable.json";
import IComposeReceiverAccountBase from "./artifacts/contracts/IComposeReceiverAccountBase.sol/IComposeReceiverAccountBase.json";
import IComposeTransportFacet from "./artifacts/contracts/IComposeTransportFacet.sol/IComposeTransportFacet.json";
import IConfirmedBlockHeightExists from "./artifacts/contracts/IConfirmedBlockHeightExists.sol/IConfirmedBlockHeightExists.json";
import IConfirmedBlockHeightExistsVerification from "./artifacts/contracts/IConfirmedBlockHeightExistsVerification.sol/IConfirmedBlockHeightExistsVerification.json";
import IControlledAccount from "./artifacts/contracts/IControlledAccount.sol/IControlledAccount.json";
import ICoreVaultClient from "./artifacts/contracts/ICoreVaultClient.sol/ICoreVaultClient.json";
import ICoreVaultClientSettings from "./artifacts/contracts/ICoreVaultClientSettings.sol/ICoreVaultClientSettings.json";
import ICoreVaultManager from "./artifacts/contracts/ICoreVaultManager.sol/ICoreVaultManager.json";
import IDelegationAccount from "./artifacts/contracts/IDelegationAccount.sol/IDelegationAccount.json";
import IDiamond from "./artifacts/contracts/diamond/interfaces/IDiamond.sol/IDiamond.json";
import IDiamondCut from "./artifacts/contracts/diamond/interfaces/IDiamondCut.sol/IDiamondCut.json";
import IDiamondGovernance from "./artifacts/contracts/IDiamondGovernance.sol/IDiamondGovernance.json";
import IDiamondLoupe from "./artifacts/contracts/diamond/interfaces/IDiamondLoupe.sol/IDiamondLoupe.json";
import IDirectMinting from "./artifacts/contracts/IDirectMinting.sol/IDirectMinting.json";
import IDirectMintingSettings from "./artifacts/contracts/IDirectMintingSettings.sol/IDirectMintingSettings.json";
import IDistributionToDelegators from "./artifacts/contracts/IDistributionToDelegators.sol/IDistributionToDelegators.json";
import IERC165 from "./artifacts/contracts/diamond/interfaces/IERC165.sol/IERC165.json";
import IERC173 from "./artifacts/contracts/diamond/interfaces/IERC173.sol/IERC173.json";
import IEVMTransaction from "./artifacts/contracts/IEVMTransaction.sol/IEVMTransaction.json";
import IEVMTransactionVerification from "./artifacts/contracts/IEVMTransactionVerification.sol/IEVMTransactionVerification.json";
import IEntityManager from "./artifacts/contracts/IEntityManager.sol/IEntityManager.json";
import IExecutorsFacet from "./artifacts/contracts/IExecutorsFacet.sol/IExecutorsFacet.json";
import IExtensionGovernance from "./artifacts/contracts/IExtensionGovernance.sol/IExtensionGovernance.json";
import IExtensionManager from "./artifacts/contracts/IExtensionManager.sol/IExtensionManager.json";
import IExternalAddresses from "./artifacts/contracts/IExternalAddresses.sol/IExternalAddresses.json";
import IExternalNetwork from "./artifacts/contracts/IExternalNetwork.sol/IExternalNetwork.json";
import IFAsset from "./artifacts/contracts/IFAsset.sol/IFAsset.json";
import IFAssetRedeemComposer from "./artifacts/contracts/IFAssetRedeemComposer.sol/IFAssetRedeemComposer.json";
import IFAssetRedeemerAccount from "./artifacts/contracts/IFAssetRedeemerAccount.sol/IFAssetRedeemerAccount.json";
import IFastUpdateIncentiveManager from "./artifacts/contracts/IFastUpdateIncentiveManager.sol/IFastUpdateIncentiveManager.json";
import IFastUpdater from "./artifacts/contracts/IFastUpdater.sol/IFastUpdater.json";
import IFastUpdatesConfiguration from "./artifacts/contracts/IFastUpdatesConfiguration.sol/IFastUpdatesConfiguration.json";
import IFdc2Hub from "./artifacts/contracts/IFdc2Hub.sol/IFdc2Hub.json";
import IFdc2InflationConfigurations from "./artifacts/contracts/IFdc2InflationConfigurations.sol/IFdc2InflationConfigurations.json";
import IFdc2RequestFeeConfigurations from "./artifacts/contracts/IFdc2RequestFeeConfigurations.sol/IFdc2RequestFeeConfigurations.json";
import IFdc2RewardOffersManager from "./artifacts/contracts/IFdc2RewardOffersManager.sol/IFdc2RewardOffersManager.json";
import IFdc2Verification from "./artifacts/contracts/IFdc2Verification.sol/IFdc2Verification.json";
import IFdcHub from "./artifacts/contracts/IFdcHub.sol/IFdcHub.json";
import IFdcInflationConfigurations from "./artifacts/contracts/IFdcInflationConfigurations.sol/IFdcInflationConfigurations.json";
import IFdcRequestFeeConfigurations from "./artifacts/contracts/IFdcRequestFeeConfigurations.sol/IFdcRequestFeeConfigurations.json";
import IFdcVerification from "./artifacts/contracts/IFdcVerification.sol/IFdcVerification.json";
import IFeeCalculator from "./artifacts/contracts/IFeeCalculator.sol/IFeeCalculator.json";
import IFlareAssetRegistry from "./artifacts/contracts/IFlareAssetRegistry.sol/IFlareAssetRegistry.json";
import IFlareContractRegistry from "./artifacts/contracts/IFlareContractRegistry.sol/IFlareContractRegistry.json";
import IFlareDaemonize from "./artifacts/contracts/genesis/interfaces/IFlareDaemonize.sol/IFlareDaemonize.json";
import IFlareGovernance from "./artifacts/contracts/IFlareGovernance.sol/IFlareGovernance.json";
import IFlareSystemsCalculator from "./artifacts/contracts/IFlareSystemsCalculator.sol/IFlareSystemsCalculator.json";
import IFlareSystemsManager from "./artifacts/contracts/IFlareSystemsManager.sol/IFlareSystemsManager.json";
import IFlareTeeManager from "./artifacts/contracts/IFlareTeeManager.sol/IFlareTeeManager.json";
import IFlareTeeManagerAdmin from "./artifacts/contracts/IFlareTeeManagerAdmin.sol/IFlareTeeManagerAdmin.json";
import IFlareTeeManagerMachines from "./artifacts/contracts/IFlareTeeManagerMachines.sol/IFlareTeeManagerMachines.json";
import IFlareTeeManagerOperations from "./artifacts/contracts/IFlareTeeManagerOperations.sol/IFlareTeeManagerOperations.json";
import IFlareTeeManagerWalletKeys from "./artifacts/contracts/IFlareTeeManagerWalletKeys.sol/IFlareTeeManagerWalletKeys.json";
import IFlareTeeManagerWallets from "./artifacts/contracts/IFlareTeeManagerWallets.sol/IFlareTeeManagerWallets.json";
import IForbiddenAddressList from "./artifacts/contracts/IForbiddenAddressList.sol/IForbiddenAddressList.json";
import IFtso from "./artifacts/contracts/IFtso.sol/IFtso.json";
import IFtsoFeedDecimals from "./artifacts/contracts/IFtsoFeedDecimals.sol/IFtsoFeedDecimals.json";
import IFtsoFeedIdConverter from "./artifacts/contracts/IFtsoFeedIdConverter.sol/IFtsoFeedIdConverter.json";
import IFtsoFeedPublisher from "./artifacts/contracts/IFtsoFeedPublisher.sol/IFtsoFeedPublisher.json";
import IFtsoGenesis from "./artifacts/contracts/genesis/interfaces/IFtsoGenesis.sol/IFtsoGenesis.json";
import IFtsoInflationConfigurations from "./artifacts/contracts/IFtsoInflationConfigurations.sol/IFtsoInflationConfigurations.json";
import IFtsoManager from "./artifacts/contracts/IFtsoManager.sol/IFtsoManager.json";
import IFtsoManagerGenesis from "./artifacts/contracts/genesis/interfaces/IFtsoManagerGenesis.sol/IFtsoManagerGenesis.json";
import IFtsoRegistry from "./artifacts/contracts/IFtsoRegistry.sol/IFtsoRegistry.json";
import IFtsoRegistryGenesis from "./artifacts/contracts/genesis/interfaces/IFtsoRegistryGenesis.sol/IFtsoRegistryGenesis.json";
import IFtsoRewardManager from "./artifacts/contracts/IFtsoRewardManager.sol/IFtsoRewardManager.json";
import IFtsoRewardOffersManager from "./artifacts/contracts/IFtsoRewardOffersManager.sol/IFtsoRewardOffersManager.json";
import IGenericRewardManager from "./artifacts/contracts/IGenericRewardManager.sol/IGenericRewardManager.json";
import IGovernanceSettings from "./artifacts/contracts/IGovernanceSettings.sol/IGovernanceSettings.json";
import IGovernanceVotePower from "./artifacts/contracts/IGovernanceVotePower.sol/IGovernanceVotePower.json";
import IGovernor from "./artifacts/contracts/IGovernor.sol/IGovernor.json";
import IIAddressUpdatable from "./artifacts/contracts/addressUpdater/interfaces/IIAddressUpdatable.sol/IIAddressUpdatable.json";
import IIAddressUpdater from "./artifacts/contracts/addressUpdater/interfaces/IIAddressUpdater.sol/IIAddressUpdater.json";
import IIClaimSetupManager from "./artifacts/contracts/protocol/interfaces/IIClaimSetupManager.sol/IIClaimSetupManager.json";
import IICleanable from "./artifacts/contracts/token/interfaces/IICleanable.sol/IICleanable.json";
import IICleanupBlockNumberManager from "./artifacts/contracts/protocol/interfaces/IICleanupBlockNumberManager.sol/IICleanupBlockNumberManager.json";
import IICombinedNatBalance from "./artifacts/contracts/token/interfaces/IICombinedNatBalance.sol/IICombinedNatBalance.json";
import IICustomFeed from "./artifacts/contracts/customFeeds/interfaces/IICustomFeed.sol/IICustomFeed.json";
import IIERC20WithMetadata from "./artifacts/contracts/assetRegistry/interfaces/IIERC20WithMetadata.sol/IIERC20WithMetadata.json";
import IIEntityManager from "./artifacts/contracts/protocol/interfaces/IIEntityManager.sol/IIEntityManager.json";
import IIFastUpdaterView from "./artifacts/contracts/fscV1/interfaces/IIFastUpdaterView.sol/IIFastUpdaterView.json";
import IIFlareAssetRegistry from "./artifacts/contracts/assetRegistry/interfaces/IIFlareAssetRegistry.sol/IIFlareAssetRegistry.json";
import IIFlareAssetRegistryProvider from "./artifacts/contracts/assetRegistry/interfaces/IIFlareAssetRegistryProvider.sol/IIFlareAssetRegistryProvider.json";
import IIFlareGovernance from "./artifacts/contracts/governance/interfaces/IIFlareGovernance.sol/IIFlareGovernance.json";
import IIFlareSystemsCalculator from "./artifacts/contracts/protocol/interfaces/IIFlareSystemsCalculator.sol/IIFlareSystemsCalculator.json";
import IIFlareSystemsManager from "./artifacts/contracts/protocol/interfaces/IIFlareSystemsManager.sol/IIFlareSystemsManager.json";
import IIForbiddenAddressList from "./artifacts/contracts/compliance/interfaces/IIForbiddenAddressList.sol/IIForbiddenAddressList.json";
import IIFtso from "./artifacts/contracts/ftso/interfaces/IIFtso.sol/IIFtso.json";
import IIFtsoFeedPublisher from "./artifacts/contracts/ftso/interfaces/IIFtsoFeedPublisher.sol/IIFtsoFeedPublisher.json";
import IIFtsoManager from "./artifacts/contracts/ftso/interfaces/IIFtsoManager.sol/IIFtsoManager.json";
import IIFtsoManagerProxy from "./artifacts/contracts/fscV1/interfaces/IIFtsoManagerProxy.sol/IIFtsoManagerProxy.json";
import IIFtsoManagerV1 from "./artifacts/contracts/ftso/interfaces/IIFtsoManagerV1.sol/IIFtsoManagerV1.json";
import IIFtsoRegistry from "./artifacts/contracts/utils/interfaces/IIFtsoRegistry.sol/IIFtsoRegistry.json";
import IIFtsoRewardManager from "./artifacts/contracts/tokenPools/interfaces/IIFtsoRewardManager.sol/IIFtsoRewardManager.json";
import IIGenericRewardManager from "./artifacts/contracts/tokenPools/interfaces/IIGenericRewardManager.sol/IIGenericRewardManager.json";
import IIGovernanceVotePower from "./artifacts/contracts/token/interfaces/IIGovernanceVotePower.sol/IIGovernanceVotePower.json";
import IIGovernorProposer from "./artifacts/contracts/governance/interfaces/IIGovernorProposer.sol/IIGovernorProposer.json";
import IIIncentivePoolAllocation from "./artifacts/contracts/tokenPools/interfaces/IIIncentivePoolAllocation.sol/IIIncentivePoolAllocation.json";
import IIIncentivePoolPercentageProvider from "./artifacts/contracts/tokenPools/interfaces/IIIncentivePoolPercentageProvider.sol/IIIncentivePoolPercentageProvider.json";
import IIIncentivePoolReceiver from "./artifacts/contracts/tokenPools/interfaces/IIIncentivePoolReceiver.sol/IIIncentivePoolReceiver.json";
import IIIncentivePoolSharingPercentageProvider from "./artifacts/contracts/tokenPools/interfaces/IIIncentivePoolSharingPercentageProvider.sol/IIIncentivePoolSharingPercentageProvider.json";
import IIInflationAllocation from "./artifacts/contracts/inflation/interfaces/IIInflationAllocation.sol/IIInflationAllocation.json";
import IIInflationReceiver from "./artifacts/contracts/inflation/interfaces/IIInflationReceiver.sol/IIInflationReceiver.json";
import IIInflationReceiverV1 from "./artifacts/contracts/inflation/interfaces/IIInflationReceiverV1.sol/IIInflationReceiverV1.json";
import IINodePossessionVerifier from "./artifacts/contracts/protocol/interfaces/IINodePossessionVerifier.sol/IINodePossessionVerifier.json";
import IIPChainStakeMirrorVerifier from "./artifacts/contracts/staking/interfaces/IIPChainStakeMirrorVerifier.sol/IIPChainStakeMirrorVerifier.json";
import IIPollingFoundation from "./artifacts/contracts/governance/interfaces/IIPollingFoundation.sol/IIPollingFoundation.json";
import IIPollingManagementGroup from "./artifacts/contracts/governance/interfaces/IIPollingManagementGroup.sol/IIPollingManagementGroup.json";
import IIPreInflationCalculation from "./artifacts/contracts/inflation/interfaces/IIPreInflationCalculation.sol/IIPreInflationCalculation.json";
import IIPriceSubmitter from "./artifacts/contracts/genesis/interfaces/IIPriceSubmitter.sol/IIPriceSubmitter.json";
import IIPublicKeyVerifier from "./artifacts/contracts/protocol/interfaces/IIPublicKeyVerifier.sol/IIPublicKeyVerifier.json";
import IIRandomProvider from "./artifacts/contracts/utils/interfaces/IIRandomProvider.sol/IIRandomProvider.json";
import IIRelay from "./artifacts/contracts/protocol/interfaces/IIRelay.sol/IIRelay.json";
import IIRewardEpochSwitchoverTrigger from "./artifacts/contracts/protocol/interfaces/IIRewardEpochSwitchoverTrigger.sol/IIRewardEpochSwitchoverTrigger.json";
import IIRewardManager from "./artifacts/contracts/protocol/interfaces/IIRewardManager.sol/IIRewardManager.json";
import IISubmission from "./artifacts/contracts/protocol/interfaces/IISubmission.sol/IISubmission.json";
import IISupply from "./artifacts/contracts/inflation/interfaces/IISupply.sol/IISupply.json";
import IITokenPool from "./artifacts/contracts/tokenPools/interfaces/IITokenPool.sol/IITokenPool.json";
import IIVPContract from "./artifacts/contracts/token/interfaces/IIVPContract.sol/IIVPContract.json";
import IIVPToken from "./artifacts/contracts/token/interfaces/IIVPToken.sol/IIVPToken.json";
import IIVoterRegistrationTrigger from "./artifacts/contracts/protocol/interfaces/IIVoterRegistrationTrigger.sol/IIVoterRegistrationTrigger.json";
import IIVoterRegistry from "./artifacts/contracts/protocol/interfaces/IIVoterRegistry.sol/IIVoterRegistry.json";
import IIVoterWhitelister from "./artifacts/contracts/utils/interfaces/IIVoterWhitelister.sol/IIVoterWhitelister.json";
import IIncreaseManager from "./artifacts/contracts/IIncreaseManager.sol/IIncreaseManager.json";
import IInflationGenesis from "./artifacts/contracts/genesis/interfaces/IInflationGenesis.sol/IInflationGenesis.json";
import IInstructionFeesFacet from "./artifacts/contracts/IInstructionFeesFacet.sol/IInstructionFeesFacet.json";
import IInstructions from "./artifacts/contracts/IInstructions.sol/IInstructions.json";
import IInstructionsFacet from "./artifacts/contracts/IInstructionsFacet.sol/IInstructionsFacet.json";
import ILoanSubaccount from "./artifacts/contracts/ILoanSubaccount.sol/ILoanSubaccount.json";
import IMachineEmergencyPause from "./artifacts/contracts/IMachineEmergencyPause.sol/IMachineEmergencyPause.json";
import IMachineManager from "./artifacts/contracts/IMachineManager.sol/IMachineManager.json";
import IMachinePathManager from "./artifacts/contracts/IMachinePathManager.sol/IMachinePathManager.json";
import IMasterAccountController from "./artifacts/contracts/IMasterAccountController.sol/IMasterAccountController.json";
import IMemoInstructionsFacet from "./artifacts/contracts/IMemoInstructionsFacet.sol/IMemoInstructionsFacet.json";
import IMintingTagManager from "./artifacts/contracts/IMintingTagManager.sol/IMintingTagManager.json";
import IMorpho from "./artifacts/contracts/smartAccounts/interfaces/IMorpho.sol/IMorpho.json";
import IMorphoLoanMarketsFacet from "./artifacts/contracts/IMorphoLoanMarketsFacet.sol/IMorphoLoanMarketsFacet.json";
import IMorphoLoanSubaccountRemote from "./artifacts/contracts/IMorphoLoanSubaccountRemote.sol/IMorphoLoanSubaccountRemote.json";
import IOperationFees from "./artifacts/contracts/IOperationFees.sol/IOperationFees.json";
import IOwnableWithTimelock from "./artifacts/contracts/IOwnableWithTimelock.sol/IOwnableWithTimelock.json";
import IOwnerAllowlist from "./artifacts/contracts/IOwnerAllowlist.sol/IOwnerAllowlist.json";
import IPChainStakeMirror from "./artifacts/contracts/IPChainStakeMirror.sol/IPChainStakeMirror.json";
import IPChainStakeMirrorMultiSigVoting from "./artifacts/contracts/IPChainStakeMirrorMultiSigVoting.sol/IPChainStakeMirrorMultiSigVoting.json";
import IPChainStakeMirrorVerifier from "./artifacts/contracts/IPChainStakeMirrorVerifier.sol/IPChainStakeMirrorVerifier.json";
import IPChainVotePower from "./artifacts/contracts/IPChainVotePower.sol/IPChainVotePower.json";
import IPMWFeeProof from "./artifacts/contracts/IPMWFeeProof.sol/IPMWFeeProof.json";
import IPMWMultisigAccountConfigured from "./artifacts/contracts/IPMWMultisigAccountConfigured.sol/IPMWMultisigAccountConfigured.json";
import IPMWMultisigUtxoConfigured from "./artifacts/contracts/IPMWMultisigUtxoConfigured.sol/IPMWMultisigUtxoConfigured.json";
import IPMWPaymentStatus from "./artifacts/contracts/IPMWPaymentStatus.sol/IPMWPaymentStatus.json";
import IPauseFacet from "./artifacts/contracts/IPauseFacet.sol/IPauseFacet.json";
import IPayment from "./artifacts/contracts/IPayment.sol/IPayment.json";
import IPaymentProofsFacet from "./artifacts/contracts/IPaymentProofsFacet.sol/IPaymentProofsFacet.json";
import IPaymentVerification from "./artifacts/contracts/IPaymentVerification.sol/IPaymentVerification.json";
import IPersonalAccount from "./artifacts/contracts/IPersonalAccount.sol/IPersonalAccount.json";
import IPersonalAccountBase from "./artifacts/contracts/IPersonalAccountBase.sol/IPersonalAccountBase.json";
import IPersonalAccountProvider from "./artifacts/contracts/IPersonalAccountProvider.sol/IPersonalAccountProvider.json";
import IPersonalAccountRemote from "./artifacts/contracts/IPersonalAccountRemote.sol/IPersonalAccountRemote.json";
import IPersonalAccountsFacet from "./artifacts/contracts/IPersonalAccountsFacet.sol/IPersonalAccountsFacet.json";
import IPollingFtso from "./artifacts/contracts/IPollingFtso.sol/IPollingFtso.json";
import IPollingManagementGroup from "./artifacts/contracts/IPollingManagementGroup.sol/IPollingManagementGroup.json";
import IPriceSubmitter from "./artifacts/contracts/IPriceSubmitter.sol/IPriceSubmitter.json";
import IRNat from "./artifacts/contracts/IRNat.sol/IRNat.json";
import IRNatAccount from "./artifacts/contracts/IRNatAccount.sol/IRNatAccount.json";
import IRandomProvider from "./artifacts/contracts/IRandomProvider.sol/IRandomProvider.json";
import IReaderFacet from "./artifacts/contracts/IReaderFacet.sol/IReaderFacet.json";
import IRedeemExtended from "./artifacts/contracts/IRedeemExtended.sol/IRedeemExtended.json";
import IRedeemExtendedSettings from "./artifacts/contracts/IRedeemExtendedSettings.sol/IRedeemExtendedSettings.json";
import IRedeemingSubaccount from "./artifacts/contracts/IRedeemingSubaccount.sol/IRedeemingSubaccount.json";
import IRedemptionTimeExtension from "./artifacts/contracts/IRedemptionTimeExtension.sol/IRedemptionTimeExtension.json";
import IReferencedPaymentNonexistence from "./artifacts/contracts/IReferencedPaymentNonexistence.sol/IReferencedPaymentNonexistence.json";
import IReferencedPaymentNonexistenceVerification from "./artifacts/contracts/IReferencedPaymentNonexistenceVerification.sol/IReferencedPaymentNonexistenceVerification.json";
import IRelay from "./artifacts/contracts/IRelay.sol/IRelay.json";
import IRewardManager from "./artifacts/contracts/IRewardManager.sol/IRewardManager.json";
import ISafeMinimal from "./artifacts/contracts/utils/interfaces/ISafeMinimal.sol/ISafeMinimal.json";
import ISubaccount from "./artifacts/contracts/ISubaccount.sol/ISubaccount.json";
import ISubaccountsFacet from "./artifacts/contracts/ISubaccountsFacet.sol/ISubaccountsFacet.json";
import ISubmission from "./artifacts/contracts/ISubmission.sol/ISubmission.json";
import ITeeAvailabilityCheck from "./artifacts/contracts/ITeeAvailabilityCheck.sol/ITeeAvailabilityCheck.json";
import ITeeCommonErrors from "./artifacts/contracts/ITeeCommonErrors.sol/ITeeCommonErrors.json";
import ITeeExtensionStateVerifier from "./artifacts/contracts/ITeeExtensionStateVerifier.sol/ITeeExtensionStateVerifier.json";
import ITeePayments from "./artifacts/contracts/ITeePayments.sol/ITeePayments.json";
import ITeePaymentsBase from "./artifacts/contracts/ITeePaymentsBase.sol/ITeePaymentsBase.json";
import ITeePaymentsConfigVerifier from "./artifacts/contracts/ITeePaymentsConfigVerifier.sol/ITeePaymentsConfigVerifier.json";
import ITeePaymentsFeeScheduleManager from "./artifacts/contracts/ITeePaymentsFeeScheduleManager.sol/ITeePaymentsFeeScheduleManager.json";
import ITeePaymentsModel from "./artifacts/contracts/ITeePaymentsModel.sol/ITeePaymentsModel.json";
import ITeePaymentsRegistry from "./artifacts/contracts/ITeePaymentsRegistry.sol/ITeePaymentsRegistry.json";
import ITeePaymentsUtxo from "./artifacts/contracts/ITeePaymentsUtxo.sol/ITeePaymentsUtxo.json";
import ITeeRewardOffersManager from "./artifacts/contracts/ITeeRewardOffersManager.sol/ITeeRewardOffersManager.json";
import ITimelockFacet from "./artifacts/contracts/ITimelockFacet.sol/ITimelockFacet.json";
import ITypeTemplate from "./artifacts/contracts/fdc/interfaces/ITypeTemplate.sol/ITypeTemplate.json";
import ITypeTemplateVerification from "./artifacts/contracts/fdc/interfaces/ITypeTemplateVerification.sol/ITypeTemplateVerification.json";
import IUpdateValidators from "./artifacts/contracts/utils/interfaces/IUpdateValidators.sol/IUpdateValidators.json";
import IVPContractEvents from "./artifacts/contracts/IVPContractEvents.sol/IVPContractEvents.json";
import IVPToken from "./artifacts/contracts/IVPToken.sol/IVPToken.json";
import IValidatorRegistry from "./artifacts/contracts/IValidatorRegistry.sol/IValidatorRegistry.json";
import IValidatorRewardOffersManager from "./artifacts/contracts/IValidatorRewardOffersManager.sol/IValidatorRewardOffersManager.json";
import IVaultsFacet from "./artifacts/contracts/IVaultsFacet.sol/IVaultsFacet.json";
import IVerification from "./artifacts/contracts/IVerification.sol/IVerification.json";
import IVoterPreRegistry from "./artifacts/contracts/IVoterPreRegistry.sol/IVoterPreRegistry.json";
import IVoterRegistry from "./artifacts/contracts/IVoterRegistry.sol/IVoterRegistry.json";
import IVoterWhitelister from "./artifacts/contracts/IVoterWhitelister.sol/IVoterWhitelister.json";
import IVrf from "./artifacts/contracts/IVrf.sol/IVrf.json";
import IVrfVerifier from "./artifacts/contracts/IVrfVerifier.sol/IVrfVerifier.json";
import IWNat from "./artifacts/contracts/IWNat.sol/IWNat.json";
import IWNatDelegationFee from "./artifacts/contracts/IWNatDelegationFee.sol/IWNatDelegationFee.json";
import IWalletBackupManager from "./artifacts/contracts/IWalletBackupManager.sol/IWalletBackupManager.json";
import IWalletKeyManager from "./artifacts/contracts/IWalletKeyManager.sol/IWalletKeyManager.json";
import IWalletManager from "./artifacts/contracts/IWalletManager.sol/IWalletManager.json";
import IWalletProjectManager from "./artifacts/contracts/IWalletProjectManager.sol/IWalletProjectManager.json";
import IWalletProjectPause from "./artifacts/contracts/IWalletProjectPause.sol/IWalletProjectPause.json";
import IWeb2Json from "./artifacts/contracts/IWeb2Json.sol/IWeb2Json.json";
import IWeb2JsonVerification from "./artifacts/contracts/IWeb2JsonVerification.sol/IWeb2JsonVerification.json";
import IXRPPayment from "./artifacts/contracts/IXRPPayment.sol/IXRPPayment.json";
import IXRPPaymentNonexistence from "./artifacts/contracts/IXRPPaymentNonexistence.sol/IXRPPaymentNonexistence.json";
import IXRPPaymentNonexistenceVerification from "./artifacts/contracts/IXRPPaymentNonexistenceVerification.sol/IXRPPaymentNonexistenceVerification.json";
import IXRPPaymentVerification from "./artifacts/contracts/IXRPPaymentVerification.sol/IXRPPaymentVerification.json";
import IXrplProviderWalletsFacet from "./artifacts/contracts/IXrplProviderWalletsFacet.sol/IXrplProviderWalletsFacet.json";
import ProtocolsV2Interface from "./artifacts/contracts/ProtocolsV2Interface.sol/ProtocolsV2Interface.json";
import RandomNumberV2Interface from "./artifacts/contracts/RandomNumberV2Interface.sol/RandomNumberV2Interface.json";
import RedemptionRequestInfo from "./artifacts/contracts/data/RedemptionRequestInfo.sol/RedemptionRequestInfo.json";
import RedemptionTicketInfo from "./artifacts/contracts/data/RedemptionTicketInfo.sol/RedemptionTicketInfo.json";
import RewardsV2Interface from "./artifacts/contracts/RewardsV2Interface.sol/RewardsV2Interface.json";
import TestFtsoV2Interface from "./artifacts/contracts/TestFtsoV2Interface.sol/TestFtsoV2Interface.json";

import { Contract, Provider } from "ethers";
import { FlareContractRegistryAddress } from "../index";

const nameToAddress = async (name: string, provider: Provider): Promise<string> => {
    const fcrContract = new Contract(FlareContractRegistryAddress, interfaceAbis.IFlareContractRegistry, provider);
    return await fcrContract.getContractAddressByName(name);
};

export const interfaceAbis: { [key: string]: any } = {
    AgentInfo: AgentInfo,
    AgentSettings: AgentSettings,
    AggregatorV3Interface: AggregatorV3Interface,
    AssetManagerSettings: AssetManagerSettings,
    AvailableAgentInfo: AvailableAgentInfo,
    CollateralReservationInfo: CollateralReservationInfo,
    CollateralType: CollateralType,
    ContractRegistry: ContractRegistry,
    EmergencyPause: EmergencyPause,
    FtsoV2Interface: FtsoV2Interface,
    IAddressBinder: IAddressBinder,
    IAddressUpdatable: IAddressUpdatable,
    IAddressValidator: IAddressValidator,
    IAddressValidity: IAddressValidity,
    IAddressValidityVerification: IAddressValidityVerification,
    IAgentAlwaysAllowedMinters: IAgentAlwaysAllowedMinters,
    IAgentOwnerRegistry: IAgentOwnerRegistry,
    IAgentPing: IAgentPing,
    IAgentVaultsFacet: IAgentVaultsFacet,
    IAssetManager: IAssetManager,
    IAssetManagerAgents: IAssetManagerAgents,
    IAssetManagerController: IAssetManagerController,
    IAssetManagerEvents: IAssetManagerEvents,
    IAssetManagerInfo: IAssetManagerInfo,
    IAssetManagerLiquidation: IAssetManagerLiquidation,
    IAssetManagerMinting: IAssetManagerMinting,
    IAssetManagerRedemption: IAssetManagerRedemption,
    IBalanceDecreasingTransaction: IBalanceDecreasingTransaction,
    IBalanceDecreasingTransactionVerification: IBalanceDecreasingTransactionVerification,
    IBridgeRoutesFacet: IBridgeRoutesFacet,
    IBridgingSubaccount: IBridgingSubaccount,
    ICChainStake: ICChainStake,
    ICChainVotePower: ICChainVotePower,
    IClaimSetupManager: IClaimSetupManager,
    ICollateralizable: ICollateralizable,
    IComposeReceiverAccountBase: IComposeReceiverAccountBase,
    IComposeTransportFacet: IComposeTransportFacet,
    IConfirmedBlockHeightExists: IConfirmedBlockHeightExists,
    IConfirmedBlockHeightExistsVerification: IConfirmedBlockHeightExistsVerification,
    IControlledAccount: IControlledAccount,
    ICoreVaultClient: ICoreVaultClient,
    ICoreVaultClientSettings: ICoreVaultClientSettings,
    ICoreVaultManager: ICoreVaultManager,
    IDelegationAccount: IDelegationAccount,
    IDiamond: IDiamond,
    IDiamondCut: IDiamondCut,
    IDiamondGovernance: IDiamondGovernance,
    IDiamondLoupe: IDiamondLoupe,
    IDirectMinting: IDirectMinting,
    IDirectMintingSettings: IDirectMintingSettings,
    IDistributionToDelegators: IDistributionToDelegators,
    IERC165: IERC165,
    IERC173: IERC173,
    IEVMTransaction: IEVMTransaction,
    IEVMTransactionVerification: IEVMTransactionVerification,
    IEntityManager: IEntityManager,
    IExecutorsFacet: IExecutorsFacet,
    IExtensionGovernance: IExtensionGovernance,
    IExtensionManager: IExtensionManager,
    IExternalAddresses: IExternalAddresses,
    IExternalNetwork: IExternalNetwork,
    IFAsset: IFAsset,
    IFAssetRedeemComposer: IFAssetRedeemComposer,
    IFAssetRedeemerAccount: IFAssetRedeemerAccount,
    IFastUpdateIncentiveManager: IFastUpdateIncentiveManager,
    IFastUpdater: IFastUpdater,
    IFastUpdatesConfiguration: IFastUpdatesConfiguration,
    IFdc2Hub: IFdc2Hub,
    IFdc2InflationConfigurations: IFdc2InflationConfigurations,
    IFdc2RequestFeeConfigurations: IFdc2RequestFeeConfigurations,
    IFdc2RewardOffersManager: IFdc2RewardOffersManager,
    IFdc2Verification: IFdc2Verification,
    IFdcHub: IFdcHub,
    IFdcInflationConfigurations: IFdcInflationConfigurations,
    IFdcRequestFeeConfigurations: IFdcRequestFeeConfigurations,
    IFdcVerification: IFdcVerification,
    IFeeCalculator: IFeeCalculator,
    IFlareAssetRegistry: IFlareAssetRegistry,
    IFlareContractRegistry: IFlareContractRegistry,
    IFlareDaemonize: IFlareDaemonize,
    IFlareGovernance: IFlareGovernance,
    IFlareSystemsCalculator: IFlareSystemsCalculator,
    IFlareSystemsManager: IFlareSystemsManager,
    IFlareTeeManager: IFlareTeeManager,
    IFlareTeeManagerAdmin: IFlareTeeManagerAdmin,
    IFlareTeeManagerMachines: IFlareTeeManagerMachines,
    IFlareTeeManagerOperations: IFlareTeeManagerOperations,
    IFlareTeeManagerWalletKeys: IFlareTeeManagerWalletKeys,
    IFlareTeeManagerWallets: IFlareTeeManagerWallets,
    IForbiddenAddressList: IForbiddenAddressList,
    IFtso: IFtso,
    IFtsoFeedDecimals: IFtsoFeedDecimals,
    IFtsoFeedIdConverter: IFtsoFeedIdConverter,
    IFtsoFeedPublisher: IFtsoFeedPublisher,
    IFtsoGenesis: IFtsoGenesis,
    IFtsoInflationConfigurations: IFtsoInflationConfigurations,
    IFtsoManager: IFtsoManager,
    IFtsoManagerGenesis: IFtsoManagerGenesis,
    IFtsoRegistry: IFtsoRegistry,
    IFtsoRegistryGenesis: IFtsoRegistryGenesis,
    IFtsoRewardManager: IFtsoRewardManager,
    IFtsoRewardOffersManager: IFtsoRewardOffersManager,
    IGenericRewardManager: IGenericRewardManager,
    IGovernanceSettings: IGovernanceSettings,
    IGovernanceVotePower: IGovernanceVotePower,
    IGovernor: IGovernor,
    IIAddressUpdatable: IIAddressUpdatable,
    IIAddressUpdater: IIAddressUpdater,
    IIClaimSetupManager: IIClaimSetupManager,
    IICleanable: IICleanable,
    IICleanupBlockNumberManager: IICleanupBlockNumberManager,
    IICombinedNatBalance: IICombinedNatBalance,
    IICustomFeed: IICustomFeed,
    IIERC20WithMetadata: IIERC20WithMetadata,
    IIEntityManager: IIEntityManager,
    IIFastUpdaterView: IIFastUpdaterView,
    IIFlareAssetRegistry: IIFlareAssetRegistry,
    IIFlareAssetRegistryProvider: IIFlareAssetRegistryProvider,
    IIFlareGovernance: IIFlareGovernance,
    IIFlareSystemsCalculator: IIFlareSystemsCalculator,
    IIFlareSystemsManager: IIFlareSystemsManager,
    IIForbiddenAddressList: IIForbiddenAddressList,
    IIFtso: IIFtso,
    IIFtsoFeedPublisher: IIFtsoFeedPublisher,
    IIFtsoManager: IIFtsoManager,
    IIFtsoManagerProxy: IIFtsoManagerProxy,
    IIFtsoManagerV1: IIFtsoManagerV1,
    IIFtsoRegistry: IIFtsoRegistry,
    IIFtsoRewardManager: IIFtsoRewardManager,
    IIGenericRewardManager: IIGenericRewardManager,
    IIGovernanceVotePower: IIGovernanceVotePower,
    IIGovernorProposer: IIGovernorProposer,
    IIIncentivePoolAllocation: IIIncentivePoolAllocation,
    IIIncentivePoolPercentageProvider: IIIncentivePoolPercentageProvider,
    IIIncentivePoolReceiver: IIIncentivePoolReceiver,
    IIIncentivePoolSharingPercentageProvider: IIIncentivePoolSharingPercentageProvider,
    IIInflationAllocation: IIInflationAllocation,
    IIInflationReceiver: IIInflationReceiver,
    IIInflationReceiverV1: IIInflationReceiverV1,
    IINodePossessionVerifier: IINodePossessionVerifier,
    IIPChainStakeMirrorVerifier: IIPChainStakeMirrorVerifier,
    IIPollingFoundation: IIPollingFoundation,
    IIPollingManagementGroup: IIPollingManagementGroup,
    IIPreInflationCalculation: IIPreInflationCalculation,
    IIPriceSubmitter: IIPriceSubmitter,
    IIPublicKeyVerifier: IIPublicKeyVerifier,
    IIRandomProvider: IIRandomProvider,
    IIRelay: IIRelay,
    IIRewardEpochSwitchoverTrigger: IIRewardEpochSwitchoverTrigger,
    IIRewardManager: IIRewardManager,
    IISubmission: IISubmission,
    IISupply: IISupply,
    IITokenPool: IITokenPool,
    IIVPContract: IIVPContract,
    IIVPToken: IIVPToken,
    IIVoterRegistrationTrigger: IIVoterRegistrationTrigger,
    IIVoterRegistry: IIVoterRegistry,
    IIVoterWhitelister: IIVoterWhitelister,
    IIncreaseManager: IIncreaseManager,
    IInflationGenesis: IInflationGenesis,
    IInstructionFeesFacet: IInstructionFeesFacet,
    IInstructions: IInstructions,
    IInstructionsFacet: IInstructionsFacet,
    ILoanSubaccount: ILoanSubaccount,
    IMachineEmergencyPause: IMachineEmergencyPause,
    IMachineManager: IMachineManager,
    IMachinePathManager: IMachinePathManager,
    IMasterAccountController: IMasterAccountController,
    IMemoInstructionsFacet: IMemoInstructionsFacet,
    IMintingTagManager: IMintingTagManager,
    IMorpho: IMorpho,
    IMorphoLoanMarketsFacet: IMorphoLoanMarketsFacet,
    IMorphoLoanSubaccountRemote: IMorphoLoanSubaccountRemote,
    IOperationFees: IOperationFees,
    IOwnableWithTimelock: IOwnableWithTimelock,
    IOwnerAllowlist: IOwnerAllowlist,
    IPChainStakeMirror: IPChainStakeMirror,
    IPChainStakeMirrorMultiSigVoting: IPChainStakeMirrorMultiSigVoting,
    IPChainStakeMirrorVerifier: IPChainStakeMirrorVerifier,
    IPChainVotePower: IPChainVotePower,
    IPMWFeeProof: IPMWFeeProof,
    IPMWMultisigAccountConfigured: IPMWMultisigAccountConfigured,
    IPMWMultisigUtxoConfigured: IPMWMultisigUtxoConfigured,
    IPMWPaymentStatus: IPMWPaymentStatus,
    IPauseFacet: IPauseFacet,
    IPayment: IPayment,
    IPaymentProofsFacet: IPaymentProofsFacet,
    IPaymentVerification: IPaymentVerification,
    IPersonalAccount: IPersonalAccount,
    IPersonalAccountBase: IPersonalAccountBase,
    IPersonalAccountProvider: IPersonalAccountProvider,
    IPersonalAccountRemote: IPersonalAccountRemote,
    IPersonalAccountsFacet: IPersonalAccountsFacet,
    IPollingFtso: IPollingFtso,
    IPollingManagementGroup: IPollingManagementGroup,
    IPriceSubmitter: IPriceSubmitter,
    IRNat: IRNat,
    IRNatAccount: IRNatAccount,
    IRandomProvider: IRandomProvider,
    IReaderFacet: IReaderFacet,
    IRedeemExtended: IRedeemExtended,
    IRedeemExtendedSettings: IRedeemExtendedSettings,
    IRedeemingSubaccount: IRedeemingSubaccount,
    IRedemptionTimeExtension: IRedemptionTimeExtension,
    IReferencedPaymentNonexistence: IReferencedPaymentNonexistence,
    IReferencedPaymentNonexistenceVerification: IReferencedPaymentNonexistenceVerification,
    IRelay: IRelay,
    IRewardManager: IRewardManager,
    ISafeMinimal: ISafeMinimal,
    ISubaccount: ISubaccount,
    ISubaccountsFacet: ISubaccountsFacet,
    ISubmission: ISubmission,
    ITeeAvailabilityCheck: ITeeAvailabilityCheck,
    ITeeCommonErrors: ITeeCommonErrors,
    ITeeExtensionStateVerifier: ITeeExtensionStateVerifier,
    ITeePayments: ITeePayments,
    ITeePaymentsBase: ITeePaymentsBase,
    ITeePaymentsConfigVerifier: ITeePaymentsConfigVerifier,
    ITeePaymentsFeeScheduleManager: ITeePaymentsFeeScheduleManager,
    ITeePaymentsModel: ITeePaymentsModel,
    ITeePaymentsRegistry: ITeePaymentsRegistry,
    ITeePaymentsUtxo: ITeePaymentsUtxo,
    ITeeRewardOffersManager: ITeeRewardOffersManager,
    ITimelockFacet: ITimelockFacet,
    ITypeTemplate: ITypeTemplate,
    ITypeTemplateVerification: ITypeTemplateVerification,
    IUpdateValidators: IUpdateValidators,
    IVPContractEvents: IVPContractEvents,
    IVPToken: IVPToken,
    IValidatorRegistry: IValidatorRegistry,
    IValidatorRewardOffersManager: IValidatorRewardOffersManager,
    IVaultsFacet: IVaultsFacet,
    IVerification: IVerification,
    IVoterPreRegistry: IVoterPreRegistry,
    IVoterRegistry: IVoterRegistry,
    IVoterWhitelister: IVoterWhitelister,
    IVrf: IVrf,
    IVrfVerifier: IVrfVerifier,
    IWNat: IWNat,
    IWNatDelegationFee: IWNatDelegationFee,
    IWalletBackupManager: IWalletBackupManager,
    IWalletKeyManager: IWalletKeyManager,
    IWalletManager: IWalletManager,
    IWalletProjectManager: IWalletProjectManager,
    IWalletProjectPause: IWalletProjectPause,
    IWeb2Json: IWeb2Json,
    IWeb2JsonVerification: IWeb2JsonVerification,
    IXRPPayment: IXRPPayment,
    IXRPPaymentNonexistence: IXRPPaymentNonexistence,
    IXRPPaymentNonexistenceVerification: IXRPPaymentNonexistenceVerification,
    IXRPPaymentVerification: IXRPPaymentVerification,
    IXrplProviderWalletsFacet: IXrplProviderWalletsFacet,
    ProtocolsV2Interface: ProtocolsV2Interface,
    RandomNumberV2Interface: RandomNumberV2Interface,
    RedemptionRequestInfo: RedemptionRequestInfo,
    RedemptionTicketInfo: RedemptionTicketInfo,
    RewardsV2Interface: RewardsV2Interface,
    TestFtsoV2Interface: TestFtsoV2Interface,
};

export const products: {
    [key: string]: {
        name: string;
        interface: string;
        registry: string;
        abi: any;
        getAddress: (provider: Provider) => Promise<string>;
    };
} = {
    AssetManagerController: {
        name: "AssetManagerController",
        interface: "IAssetManagerController",
        registry: "AssetManagerController",
        abi: interfaceAbis.IAssetManagerController,
        getAddress: async (provider: Provider) => await nameToAddress("AssetManagerController", provider),
    },
    AssetManagerFXRP: {
        name: "AssetManagerFXRP",
        interface: "IAssetManager",
        registry: "AssetManagerFXRP",
        abi: interfaceAbis.IAssetManager,
        getAddress: async (provider: Provider) => await nameToAddress("AssetManagerFXRP", provider),
    },
    ClaimSetupManager: {
        name: "ClaimSetupManager",
        interface: "IClaimSetupManager",
        registry: "ClaimSetupManager",
        abi: interfaceAbis.IClaimSetupManager,
        getAddress: async (provider: Provider) => await nameToAddress("ClaimSetupManager", provider),
    },
    EntityManager: {
        name: "EntityManager",
        interface: "IEntityManager",
        registry: "EntityManager",
        abi: interfaceAbis.IEntityManager,
        getAddress: async (provider: Provider) => await nameToAddress("EntityManager", provider),
    },
    FastUpdateIncentiveManager: {
        name: "FastUpdateIncentiveManager",
        interface: "IFastUpdateIncentiveManager",
        registry: "FastUpdateIncentiveManager",
        abi: interfaceAbis.IFastUpdateIncentiveManager,
        getAddress: async (provider: Provider) => await nameToAddress("FastUpdateIncentiveManager", provider),
    },
    FastUpdater: {
        name: "FastUpdater",
        interface: "IFastUpdater",
        registry: "FastUpdater",
        abi: interfaceAbis.IFastUpdater,
        getAddress: async (provider: Provider) => await nameToAddress("FastUpdater", provider),
    },
    FastUpdatesConfiguration: {
        name: "FastUpdatesConfiguration",
        interface: "IFastUpdatesConfiguration",
        registry: "FastUpdatesConfiguration",
        abi: interfaceAbis.IFastUpdatesConfiguration,
        getAddress: async (provider: Provider) => await nameToAddress("FastUpdatesConfiguration", provider),
    },
    FdcHub: {
        name: "FdcHub",
        interface: "IFdcHub",
        registry: "FdcHub",
        abi: interfaceAbis.IFdcHub,
        getAddress: async (provider: Provider) => await nameToAddress("FdcHub", provider),
    },
    FdcRequestFeeConfigurations: {
        name: "FdcRequestFeeConfigurations",
        interface: "IFdcRequestFeeConfigurations",
        registry: "FdcRequestFeeConfigurations",
        abi: interfaceAbis.IFdcRequestFeeConfigurations,
        getAddress: async (provider: Provider) => await nameToAddress("FdcRequestFeeConfigurations", provider),
    },
    FdcVerification: {
        name: "FdcVerification",
        interface: "IFdcVerification",
        registry: "FdcVerification",
        abi: interfaceAbis.IFdcVerification,
        getAddress: async (provider: Provider) => await nameToAddress("FdcVerification", provider),
    },
    FeeCalculator: {
        name: "FeeCalculator",
        interface: "IFeeCalculator",
        registry: "FeeCalculator",
        abi: interfaceAbis.IFeeCalculator,
        getAddress: async (provider: Provider) => await nameToAddress("FeeCalculator", provider),
    },
    FlareAssetRegistry: {
        name: "FlareAssetRegistry",
        interface: "IFlareAssetRegistry",
        registry: "FlareAssetRegistry",
        abi: interfaceAbis.IFlareAssetRegistry,
        getAddress: async (provider: Provider) => await nameToAddress("FlareAssetRegistry", provider),
    },
    FlareContractRegistry: {
        name: "FlareContractRegistry",
        interface: "IFlareContractRegistry",
        registry: "FlareContractRegistry",
        abi: interfaceAbis.IFlareContractRegistry,
        getAddress: async (provider: Provider) => await nameToAddress("FlareContractRegistry", provider),
    },
    FlareSystemsCalculator: {
        name: "FlareSystemsCalculator",
        interface: "IFlareSystemsCalculator",
        registry: "FlareSystemsCalculator",
        abi: interfaceAbis.IFlareSystemsCalculator,
        getAddress: async (provider: Provider) => await nameToAddress("FlareSystemsCalculator", provider),
    },
    FlareSystemsManager: {
        name: "FlareSystemsManager",
        interface: "IFlareSystemsManager",
        registry: "FlareSystemsManager",
        abi: interfaceAbis.IFlareSystemsManager,
        getAddress: async (provider: Provider) => await nameToAddress("FlareSystemsManager", provider),
    },
    FtsoFeedDecimals: {
        name: "FtsoFeedDecimals",
        interface: "IFtsoFeedDecimals",
        registry: "FtsoFeedDecimals",
        abi: interfaceAbis.IFtsoFeedDecimals,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoFeedDecimals", provider),
    },
    FtsoFeedIdConverter: {
        name: "FtsoFeedIdConverter",
        interface: "IFtsoFeedIdConverter",
        registry: "FtsoFeedIdConverter",
        abi: interfaceAbis.IFtsoFeedIdConverter,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoFeedIdConverter", provider),
    },
    FtsoFeedPublisher: {
        name: "FtsoFeedPublisher",
        interface: "IFtsoFeedPublisher",
        registry: "FtsoFeedPublisher",
        abi: interfaceAbis.IFtsoFeedPublisher,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoFeedPublisher", provider),
    },
    FtsoInflationConfigurations: {
        name: "FtsoInflationConfigurations",
        interface: "IFtsoInflationConfigurations",
        registry: "FtsoInflationConfigurations",
        abi: interfaceAbis.IFtsoInflationConfigurations,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoInflationConfigurations", provider),
    },
    FtsoManager: {
        name: "FtsoManager",
        interface: "IFtsoManager",
        registry: "FtsoManager",
        abi: interfaceAbis.IFtsoManager,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoManager", provider),
    },
    FtsoRegistry: {
        name: "FtsoRegistry",
        interface: "IFtsoRegistry",
        registry: "FtsoRegistry",
        abi: interfaceAbis.IFtsoRegistry,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoRegistry", provider),
    },
    FtsoRewardManager: {
        name: "FtsoRewardManager",
        interface: "IFtsoRewardManager",
        registry: "FtsoRewardManager",
        abi: interfaceAbis.IFtsoRewardManager,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoRewardManager", provider),
    },
    FtsoRewardOffersManager: {
        name: "FtsoRewardOffersManager",
        interface: "IFtsoRewardOffersManager",
        registry: "FtsoRewardOffersManager",
        abi: interfaceAbis.IFtsoRewardOffersManager,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoRewardOffersManager", provider),
    },
    FtsoV2: {
        name: "FtsoV2",
        interface: "FtsoV2Interface",
        registry: "FtsoV2",
        abi: interfaceAbis.FtsoV2Interface,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoV2", provider),
    },
    GovernanceSettings: {
        name: "GovernanceSettings",
        interface: "IGovernanceSettings",
        registry: "GovernanceSettings",
        abi: interfaceAbis.IGovernanceSettings,
        getAddress: async (provider: Provider) => await nameToAddress("GovernanceSettings", provider),
    },
    GovernanceVotePower: {
        name: "GovernanceVotePower",
        interface: "IGovernanceVotePower",
        registry: "GovernanceVotePower",
        abi: interfaceAbis.IGovernanceVotePower,
        getAddress: async (provider: Provider) => await nameToAddress("GovernanceVotePower", provider),
    },
    MasterAccountController: {
        name: "MasterAccountController",
        interface: "IMasterAccountController",
        registry: "MasterAccountController",
        abi: interfaceAbis.IMasterAccountController,
        getAddress: async (provider: Provider) => await nameToAddress("MasterAccountController", provider),
    },
    PriceSubmitter: {
        name: "PriceSubmitter",
        interface: "IPriceSubmitter",
        registry: "PriceSubmitter",
        abi: interfaceAbis.IPriceSubmitter,
        getAddress: async (provider: Provider) => await nameToAddress("PriceSubmitter", provider),
    },
    ProtocolsV2: {
        name: "ProtocolsV2",
        interface: "ProtocolsV2Interface",
        registry: "ProtocolsV2",
        abi: interfaceAbis.ProtocolsV2Interface,
        getAddress: async (provider: Provider) => await nameToAddress("ProtocolsV2", provider),
    },
    RandomNumberV2: {
        name: "RandomNumberV2",
        interface: "RandomNumberV2Interface",
        registry: "RandomNumberV2",
        abi: interfaceAbis.RandomNumberV2Interface,
        getAddress: async (provider: Provider) => await nameToAddress("RandomNumberV2", provider),
    },
    Relay: {
        name: "Relay",
        interface: "IRelay",
        registry: "Relay",
        abi: interfaceAbis.IRelay,
        getAddress: async (provider: Provider) => await nameToAddress("Relay", provider),
    },
    RewardManager: {
        name: "RewardManager",
        interface: "IRewardManager",
        registry: "RewardManager",
        abi: interfaceAbis.IRewardManager,
        getAddress: async (provider: Provider) => await nameToAddress("RewardManager", provider),
    },
    RewardsV2: {
        name: "RewardsV2",
        interface: "RewardsV2Interface",
        registry: "RewardsV2",
        abi: interfaceAbis.RewardsV2Interface,
        getAddress: async (provider: Provider) => await nameToAddress("RewardsV2", provider),
    },
    Submission: {
        name: "Submission",
        interface: "ISubmission",
        registry: "Submission",
        abi: interfaceAbis.ISubmission,
        getAddress: async (provider: Provider) => await nameToAddress("Submission", provider),
    },
    TestFtsoV2: {
        name: "TestFtsoV2",
        interface: "TestFtsoV2Interface",
        registry: "FtsoV2",
        abi: interfaceAbis.TestFtsoV2Interface,
        getAddress: async (provider: Provider) => await nameToAddress("FtsoV2", provider),
    },
    ValidatorRewardManager: {
        name: "ValidatorRewardManager",
        interface: "IGenericRewardManager",
        registry: "ValidatorRewardManager",
        abi: interfaceAbis.IGenericRewardManager,
        getAddress: async (provider: Provider) => await nameToAddress("ValidatorRewardManager", provider),
    },
    VoterRegistry: {
        name: "VoterRegistry",
        interface: "IVoterRegistry",
        registry: "VoterRegistry",
        abi: interfaceAbis.IVoterRegistry,
        getAddress: async (provider: Provider) => await nameToAddress("VoterRegistry", provider),
    },
    VoterWhitelister: {
        name: "VoterWhitelister",
        interface: "IVoterWhitelister",
        registry: "VoterWhitelister",
        abi: interfaceAbis.IVoterWhitelister,
        getAddress: async (provider: Provider) => await nameToAddress("VoterWhitelister", provider),
    },
    WNat: {
        name: "WNat",
        interface: "IWNat",
        registry: "WNat",
        abi: interfaceAbis.IWNat,
        getAddress: async (provider: Provider) => await nameToAddress("WNat", provider),
    },
    WNatDelegationFee: {
        name: "WNatDelegationFee",
        interface: "IWNatDelegationFee",
        registry: "WNatDelegationFee",
        abi: interfaceAbis.IWNatDelegationFee,
        getAddress: async (provider: Provider) => await nameToAddress("WNatDelegationFee", provider),
    },
};
