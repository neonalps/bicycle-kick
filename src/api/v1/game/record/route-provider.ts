import { GetGamesRequestDto } from "@src/model/external/dto/get-games-request";
import { Capability } from "@src/model/internal/capabilities";
import { RequestSchema, RouteDefinition, RouteProvider } from "@src/router/types";
import { GetGameRecordRouteHandler } from "./handler";
import { requireNonNull } from "@src/util/common";
import { GameStatus } from "@src/model/type/game-status";
import { GetGameRecordRequestDto } from "@src/model/external/dto/get-game-record-request";
import { RecordSummaryDto } from "@src/model/external/dto/record-summary";

export class GetGameRecordRouteProvider implements RouteProvider<GetGameRecordRequestDto, RecordSummaryDto> {

    private readonly handler: GetGameRecordRouteHandler;

    constructor(handler: GetGameRecordRouteHandler) {
        this.handler = requireNonNull(handler);
    }

    provide(): RouteDefinition<GetGamesRequestDto, RecordSummaryDto> {
        const schema: RequestSchema = {
            querystring: {
                type: 'object',
                required: [],
                properties: {
                    status: { type: 'string', enum: [
                        GameStatus.Abandoned,
                        GameStatus.Finished,
                        GameStatus.Ongoing,
                        GameStatus.Postponed,
                        GameStatus.Scheduled,
                    ] },
                    tendency: { type: 'string' },
                    competitionId: { type: 'string' },
                    opponentId: { type: 'string' },
                    seasonId: { type: 'string' },
                    isHomeGame: { type: 'boolean' },
                    isNeutralGround: { type: 'boolean' },
                    hasAccountAttended: { type: 'boolean' },
                    hasAccountStarred: { type: 'boolean' },
                },
                additionalProperties: false,
            }
        };

        return {
            name: 'GetGameRecord',
            method: 'GET',
            path: '/api/v1/game-record',
            schema,
            handler: this.handler,
            authenticated: true,
            requiredCapabilities: [
                Capability.ReadGame,
                Capability.ReadPerson,
                Capability.ReadSeason,
            ]
        }
    }

}