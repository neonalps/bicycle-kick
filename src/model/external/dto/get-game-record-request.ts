import { GameStatus } from "@src/model/type/game-status";

export interface GetGameRecordRequestDto {
    competitionId?: string;
    opponentId?: string;
    seasonId?: string;
    tendency?: string;
    status?: GameStatus;
    isHomeGame?: boolean;
    isNeutralGround?: boolean;
    hasAccountAttended?: boolean;
    hasAccountStarred?: boolean;
}