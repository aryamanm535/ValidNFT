// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/common/ERC2981.sol";

contract XRC721 is ERC721URIStorage, Ownable, ERC2981 {
    uint256 private _tokenId;
    mapping(uint256 => uint256) public tokenPrices;

    constructor(string memory name_, string memory symbol_)
        ERC721(name_, symbol_)
        Ownable(msg.sender)
    {}

    function mint(
        string memory tokenURI,
        address royaltyReceiver,
        uint96 royaltyFeeInBips,
        uint256 priceInWei
    ) public returns (uint256) {
        _tokenId++;
        _mint(msg.sender, _tokenId);
        _setTokenURI(_tokenId, tokenURI);
        _setTokenRoyalty(_tokenId, royaltyReceiver, royaltyFeeInBips);
        tokenPrices[_tokenId] = priceInWei;
        return _tokenId;
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        virtual
        override(ERC721URIStorage, ERC2981)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
