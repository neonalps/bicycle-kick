import { GetGameRecordRequestDto } from "@src/model/external/dto/get-game-record-request";
import { RecordSummaryDto } from "@src/model/external/dto/record-summary";
import { AuthenticationContext, RouteHandler } from "@src/router/types";

export class GetGameRecordRouteHandler implements RouteHandler<GetGameRecordRequestDto, RecordSummaryDto> {

    public async handle(_: AuthenticationContext, dto: GetGameRecordRequestDto): Promise<RecordSummaryDto> {
        return {
            win: 0,
            draw: 0,
            loss: 0,
            gameCount: 0,
            avgPointsFixed: '0',
        }
    }

}