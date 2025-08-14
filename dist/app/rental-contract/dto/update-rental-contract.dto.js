"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateRentalContractDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_rental_contract_dto_1 = require("./create-rental-contract.dto");
class UpdateRentalContractDto extends (0, mapped_types_1.PartialType)(create_rental_contract_dto_1.CreateRentalContractDto) {
}
exports.UpdateRentalContractDto = UpdateRentalContractDto;
//# sourceMappingURL=update-rental-contract.dto.js.map