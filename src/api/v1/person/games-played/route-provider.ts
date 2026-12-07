import { RequestSchema, RouteDefinition, RouteProvider } from "@src/router/types";
import { requireNonNull } from "@src/util/common";
import { GetGamesPlayedRequestDto } from "@src/model/external/dto/get-games-played-request";
import { PaginatedResponseDto } from "@src/model/external/dto/paginated-response";
import { GamePlayedDto } from "@src/model/external/dto/game-played";
import { GetPersonGamesPlayedRouteHandler } from "./handler";
import { PAGINATED_REQUEST_QUERYSTRING_SCHEMA_PROPERTIES } from "@src/module/pagination/constants";
import { Capability } from "@src/model/internal/capabilities";

export class GetPersonGamesPlayedRouteProvider implements RouteProvider<GetGamesPlayedRequestDto, PaginatedResponseDto<GamePlayedDto>> {

    private readonly handler: GetPersonGamesPlayedRouteHandler;

    constructor(handler: GetPersonGamesPlayedRouteHandler) {
        this.handler = requireNonNull(handler);
    }

    provide(): RouteDefinition<GetGamesPlayedRequestDto, PaginatedResponseDto<GamePlayedDto>> {
        const schema: RequestSchema = {
            params: {
                type: 'object',
                required: [ 'personId' ],
                properties: {
                    personId: { type: 'string' },
                },
                additionalProperties: false,
            },
            querystring: {
                type: 'object',
                required: [],
                properties: {
                    playerId: { type: 'string' },
                    forMain: { type: 'boolean' },
                    onlyManager: { type: 'boolean' },
                    tendency: { type: 'string', enum: ['w', 'l', 'd'] },
                    competitionId: { type: 'string' },
                    opponentId: { type: 'string' },
                    seasonId: { type: 'string' },
                    managerPeriodId: { type: 'string' },
                    minutesPlayed: { type: 'string' },
                    goalsScored: { type: 'string' },
                    assists: { type: 'string' },
                    goalsConceded: { type: 'string' },
                    yellowCard: { type: 'boolean' },
                    yellowRedCard: { type: 'boolean' },
                    redCard: { type: 'boolean' },
                    shirt: { type: 'string' },
                    regulationPenaltiesFaced: { type: 'string' },
                    regulationPenaltiesSaved: { type: 'string' },
                    regulationPenaltiesTaken: { type: 'string' },
                    regulationPenaltiesScored: { type: 'string' },
                    psoPenaltiesFaced: { type: 'string' },
                    psoPenaltiesSaved: { type: 'string' },
                    psoPenaltiesTaken: { type: 'string' },
                    psoPenaltiesScored: { type: 'string' },
                    ...PAGINATED_REQUEST_QUERYSTRING_SCHEMA_PROPERTIES,
                },
                additionalProperties: false,
            }
        };

        return {
            name: 'GetPersonGamesPlayed',
            method: 'GET',
            path: '/api/v1/people/:personId/games-played',
            schema,
            handler: this.handler,
            authenticated: true,
            requiredCapabilities: [
                Capability.ReadPerson,
                Capability.ReadStats,
            ]
        }
    }

}